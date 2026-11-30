import React, { useEffect, useState } from 'react';
import { hostFrameStyle } from './host-style';

const VERSION = '1.0.3';

export default function CustomClock({ config = {}, style = {}, timezone }: {
  config?: Record<string, unknown>;
  style?: any;
  timezone?: string;
}) {
  const showSeconds = config.showSeconds !== false;
  const showDate = config.showDate !== false;
  const dateFormat = (config.dateFormat as string) || 'EEE, MM/dd/yy';
  const dateScale = Math.max(0.4, Math.min(4, Number(config.dateScale) || 1));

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

  const dateFontSize = `clamp(${(0.9 * dateScale).toFixed(2)}em, ${(5.5 * dateScale).toFixed(2)}cqmin, ${(2.2 * dateScale).toFixed(2)}em)`;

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
            fontSize: 'clamp(2.4em, 18cqmin, 8em)',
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
              fontSize: dateFontSize,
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
    </div>
  );
}
