import React, { useEffect, useState } from 'react';
import { hostFrameStyle } from './host-style';

const VERSION = '1.0.0';

function formatFooterTime(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false });
}

export default function CustomClock({ config = {}, style = {}, timezone }: {
  config?: Record<string, unknown>;
  style?: any;
  timezone?: string;
}) {
  const showSeconds = config.showSeconds !== false;
  const showDate = config.showDate !== false;
  const dateFormat = (config.dateFormat as string) || 'EEE, MM/dd/yy';

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const tz = timezone || undefined;
  const opts = { timeZone: tz };

  const timeStr = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12: false,
    ...opts,
  });

  let dateStr = '';
  if (showDate) {
    const sdk = (window as any).__HS_SDK__;
    if (sdk?.formatDate) {
      try {
        dateStr = sdk.formatDate(now, dateFormat);
      } catch {
        dateStr = '';
      }
    }
    if (!dateStr) {
      // Fallback that produces Mon, 11/30/26
      const day = now.toLocaleDateString('en-US', { weekday: 'short', ...opts });
      const md = now.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', ...opts });
      const yy = now.toLocaleDateString('en-US', { year: '2-digit', ...opts });
      dateStr = `${day}, ${md}/${yy}`;
    }
  }

  return (
    <div
      style={{
        ...hostFrameStyle(style),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        containerType: 'size',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.35em',
          flex: 1,
          width: '100%',
          minHeight: 0,
        }}
      >
        <div
          style={{
            fontSize: 'clamp(2.4rem, 18cqmin, 8rem)',
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: '0.02em',
            fontVariantNumeric: 'tabular-nums',
            whiteSpace: 'nowrap',
          }}
        >
          {timeStr}
        </div>
        {showDate && dateStr && (
          <div
            style={{
              fontSize: 'clamp(0.9rem, 5.5cqmin, 2.2rem)',
              fontWeight: 400,
              opacity: 0.85,
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            {dateStr}
          </div>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 6,
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 12,
          fontSize: '10px',
          lineHeight: 1.2,
          opacity: 0.4,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <span>v{VERSION}</span>
        <span>Synced {formatFooterTime(now)}</span>
      </div>
    </div>
  );
}
