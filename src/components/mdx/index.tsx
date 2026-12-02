import type { ReactNode } from "react";

// 1. TechStack — 기술 스택 뱃지 모음
export function TechStack({ items }: { items: string[] }) {
  const COLORS: Record<string, { bg: string; text: string }> = {
    Python:     { bg: "#3776AB22", text: "#3776AB" },
    Kubernetes: { bg: "#326CE522", text: "#326CE5" },
    AWS:        { bg: "#FF990022", text: "#CC7700" },
    React:      { bg: "#61DAFB22", text: "#0A7A9B" },
    FastAPI:    { bg: "#00928622", text: "#006B62" },
    MySQL:      { bg: "#4479A122", text: "#2D5F87" },
    Docker:     { bg: "#2496ED22", text: "#1A6FA8" },
    TensorFlow: { bg: "#FF6F0022", text: "#CC4F00" },
    PyTorch:    { bg: "#EE4C2C22", text: "#AA2A0A" },
    LSTM:       { bg: "#7F77DD22", text: "#534AB7" },
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "12px 0" }}>
      {items.map(item => {
        const color = COLORS[item] ?? { bg: "var(--neutral-alpha-weak)", text: "var(--neutral-on-background-medium)" };
        return (
          <span key={item} style={{
            padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500,
            background: color.bg, color: color.text,
            border: `1px solid ${color.text}33`,
          }}>{item}</span>
        );
      })}
    </div>
  );
}

// 2. MetricRow — 주요 수치 강조
export function MetricRow({ items }: { items: { value: string; label: string; color?: string }[] }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${items.length}, 1fr)`,
      gap: 12, margin: "16px 0",
    }}>
      {items.map((item, i) => (
        <div key={i} style={{
          textAlign: "center", padding: "16px 12px",
          background: "var(--neutral-alpha-weak)",
          borderRadius: 10,
          borderTop: `3px solid ${item.color ?? "var(--brand-solid-strong)"}`,
        }}>
          <div style={{ fontSize: 24, fontWeight: 600, color: item.color ?? "var(--neutral-on-background-strong)" }}>
            {item.value}
          </div>
          <div style={{ fontSize: 11, color: "var(--neutral-on-background-weak)", marginTop: 4 }}>
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// 3. CalloutBox — 중요 메모/인사이트 박스
export function CalloutBox({
  type = "info",
  children
}: {
  type?: "info" | "warning" | "success" | "tip";
  children: React.ReactNode;
}) {
  const styles = {
    info:    { border: "#378ADD", bg: "#E6F1FB", icon: "💡" },
    warning: { border: "#EF9F27", bg: "#FAEEDA", icon: "⚠️" },
    success: { border: "#1D9E75", bg: "#E1F5EE", icon: "✅" },
    tip:     { border: "#7F77DD", bg: "#EEEDFE", icon: "🎯" },
  }[type];

  return (
    <div style={{
      margin: "16px 0", padding: "12px 16px",
      background: styles.bg, borderRadius: "0 10px 10px 0",
      borderLeft: `4px solid ${styles.border}`,
      fontSize: 13, lineHeight: 1.7,
    }}>
      <span style={{ marginRight: 8 }}>{styles.icon}</span>
      {children}
    </div>
  );
}

// 4. ImageGrid — 이미지 그리드 (스크린샷 여러 개)
export function ImageGrid({ images }: { images: { src: string; caption?: string }[] }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${Math.min(images.length, 3)}, 1fr)`,
      gap: 10, margin: "16px 0",
    }}>
      {images.map((img, i) => (
        <div key={i} style={{ borderRadius: 8, overflow: "hidden",
          border: "0.5px solid var(--neutral-alpha-medium)" }}>
          <img src={img.src} alt={img.caption ?? `이미지 ${i + 1}`}
            style={{ width: "100%", display: "block", objectFit: "cover" }} />
          {img.caption && (
            <div style={{ padding: "6px 8px", fontSize: 11,
              color: "var(--neutral-on-background-weak)", textAlign: "center" }}>
              {img.caption}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}


// Compatibility blocks used by generated technical articles.
// Keep these server-renderable and dependency-free for React Server Components.
type CalloutKind = "info" | "tip" | "warning" | "success" | "important";

const CALLOUT_META: Record<CalloutKind, { label: string; mark: string; accent: string; background: string }> = {
  info: { label: "KEY POINT", mark: "i", accent: "#3976A8", background: "#EAF3FA" },
  tip: { label: "TIP", mark: "✦", accent: "#536EB2", background: "#F0F1FC" },
  warning: { label: "CAUTION", mark: "!", accent: "#A66B12", background: "#FFF5E2" },
  success: { label: "CHECKED", mark: "✓", accent: "#23845D", background: "#EAF6EF" },
  important: { label: "IMPORTANT", mark: "◆", accent: "#A64E47", background: "#FFF0ED" },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutKind;
  title?: string;
  children: ReactNode;
}) {
  const meta = CALLOUT_META[type] ?? CALLOUT_META.info;
  return (
    <aside
      role="note"
      style={{
        display: "grid",
        gridTemplateColumns: "32px minmax(0, 1fr)",
        columnGap: 12,
        margin: "24px 0",
        padding: "17px 19px",
        borderRadius: 14,
        border: "1px solid " + meta.accent + "35",
        borderLeft: "5px solid " + meta.accent,
        background: "linear-gradient(120deg, " + meta.background + " 0%, var(--page-background, #fff) 100%)",
        boxShadow: "0 8px 22px rgba(30, 50, 40, 0.06)",
        lineHeight: 1.75,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "grid",
          placeItems: "center",
          width: 30,
          height: 30,
          borderRadius: 9,
          background: meta.accent + "18",
          color: meta.accent,
          fontSize: 14,
          fontWeight: 800,
        }}
      >
        {meta.mark}
      </span>
      <div style={{ minWidth: 0 }}>
        <span
          style={{
            display: "block",
            marginBottom: 3,
            color: meta.accent,
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: "1px",
            lineHeight: 1.4,
          }}
        >
          {meta.label}
        </span>
        {title && (
          <strong style={{ display: "block", marginBottom: 7, fontSize: 14, lineHeight: 1.45 }}>
            {title}
          </strong>
        )}
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return (
    <ol
      style={{
        margin: "16px 0",
        paddingLeft: 24,
        display: "grid",
        gap: 14,
      }}
    >
      {children}
    </ol>
  );
}

export function Step({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <li style={{ paddingLeft: 4, lineHeight: 1.75 }}>
      {title && <strong style={{ display: "block", marginBottom: 4 }}>{title}</strong>}
      <div>{children}</div>
    </li>
  );
}

export function Compare({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 12,
        margin: "18px 0",
      }}
    >
      {children}
    </div>
  );
}

export function ComparePanel({
  title,
  tone = "neutral",
  children,
}: {
  title?: string;
  tone?: "good" | "bad" | "info" | "neutral";
  children: ReactNode;
}) {
  const accents = {
    good: "#23845D",
    bad: "#B7791F",
    info: "var(--brand-solid-strong)",
    neutral: "var(--neutral-border-strong)",
  };
  return (
    <section
      style={{
        padding: 14,
        borderRadius: 10,
        border: "1px solid var(--neutral-border-medium)",
        borderTop: "3px solid " + accents[tone],
        background: "var(--neutral-alpha-weak)",
        lineHeight: 1.7,
        minWidth: 0,
      }}
    >
      {title && <h4 style={{ margin: "0 0 8px", fontSize: 14 }}>{title}</h4>}
      <div>{children}</div>
    </section>
  );
}

export function Checklist({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        margin: "16px 0",
        padding: "12px 16px",
        borderRadius: 10,
        background: "var(--neutral-alpha-weak)",
        lineHeight: 1.8,
      }}
    >
      {children}
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
        gap: 12,
        margin: "16px 0",
      }}
    >
      {children}
    </div>
  );
}

export function Stat({
  value,
  label,
  detail,
}: {
  value: ReactNode;
  label: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <div
      style={{
        padding: 14,
        borderRadius: 10,
        background: "var(--neutral-alpha-weak)",
        textAlign: "center",
      }}
    >
      <strong style={{ display: "block", fontSize: 22 }}>{value}</strong>
      <span style={{ display: "block", fontSize: 13 }}>{label}</span>
      {detail && <small style={{ display: "block", marginTop: 4 }}>{detail}</small>}
    </div>
  );
}

export function Terminal({
  title = "Terminal",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section
      style={{
        margin: "16px 0",
        borderRadius: 10,
        overflow: "hidden",
        border: "1px solid var(--neutral-border-medium)",
      }}
    >
      <div
        style={{
          padding: "8px 12px",
          fontSize: 12,
          fontWeight: 600,
          background: "var(--neutral-alpha-weak)",
          borderBottom: "1px solid var(--neutral-border-medium)",
        }}
      >
        {title}
      </div>
      <div style={{ padding: 12 }}>{children}</div>
    </section>
  );
}

export function FileTree({
  title = "Project structure",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section
      style={{
        margin: "16px 0",
        borderRadius: 10,
        border: "1px solid var(--neutral-border-medium)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "8px 12px",
          fontSize: 12,
          fontWeight: 600,
          background: "var(--neutral-alpha-weak)",
        }}
      >
        {title}
      </div>
      <div style={{ padding: 12 }}>{children}</div>
    </section>
  );
}

export function Figure({
  src,
  alt = "",
  caption,
  width = "100%",
}: {
  src: string;
  alt?: string;
  caption?: string;
  width?: string;
}) {
  if (!src) return null;
  return (
    <figure style={{ margin: "18px 0", textAlign: "center" }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ display: "inline-block", width, maxWidth: "100%", height: "auto" }}
      />
      {caption && (
        <figcaption
          style={{
            marginTop: 8,
            color: "var(--neutral-on-background-weak)",
            fontSize: 12,
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol
      style={{
        listStyle: "none",
        padding: 0,
        margin: "18px 0",
        borderLeft: "2px solid var(--neutral-border-medium)",
      }}
    >
      {children}
    </ol>
  );
}

export function TimelineItem({
  date,
  title,
  children,
}: {
  date?: ReactNode;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li style={{ padding: "0 0 18px 18px", lineHeight: 1.7 }}>
      {date && <div style={{ fontSize: 12, color: "var(--neutral-on-background-weak)" }}>{date}</div>}
      {title && <strong style={{ display: "block" }}>{title}</strong>}
      <div>{children}</div>
    </li>
  );
}

