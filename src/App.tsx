import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  ExternalLink,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type Status = "Ready" | "Needs re-review" | "Not started" | "In progress";
type Filter = "All" | "Needs attention" | "Ready";
type ItemStatus = "not-started" | "prepared" | "needs-review" | "skipped";
type ItemType = "Live Book" | "Assignment" | "Mentor Assessment";
type DrawerView = "preparation" | "review-changes" | "item-detail";

type PreparationItem = {
  id: string;
  type: ItemType;
  title: string;
  required: boolean;
  status: ItemStatus;
  timestamp?: string;
  previousVersion?: string;
  previousTimestamp?: string;
  latestVersion?: string;
  latestTimestamp?: string;
  modifiedTitle?: string;
  modifiedDescription?: string;
  addedTitle?: string;
  addedDescription?: string;
};

type Session = {
  id: number;
  day: string;
  date: string;
  month: string;
  subject: string;
  title: string;
  time: string;
  duration: number;
  items: PreparationItem[];
};

type DashboardSession = Session & { status: Status };

export const initialSessions: Session[] = [
  {
    id: 1,
    day: "Thu",
    date: "3",
    month: "Dec",
    subject: "React Foundations",
    title: "Building accessible form patterns",
    time: "10:00 to 11:30 AM",
    duration: 90,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "React forms Live Book",
        required: true,
        status: "needs-review",
        timestamp: "Updated 2 Dec, 8:15 AM, after your last review",
        previousVersion: "v1",
        previousTimestamp: "30 Nov, 5:20 PM",
        latestVersion: "v2",
        latestTimestamp: "2 Dec, 8:15 AM",
        modifiedTitle: "Labels and ARIA",
        modifiedDescription: "Examples updated to use current ARIA patterns.",
        addedTitle: "New worked example",
        addedDescription: "Inline validation with accessible error messaging.",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Form validation practice set",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 30 Nov, 5:40 PM",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Accessibility rubric",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 30 Nov, 6:00 PM",
      },
    ],
  },
  {
    id: 2,
    day: "Fri",
    date: "4",
    month: "Dec",
    subject: "Engineering Practice",
    title: "Sprint board walkthrough",
    time: "10:00 to 11:00 AM",
    duration: 60,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "Sprint planning Live Book",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 1 Dec, 6:10 PM",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Board setup exercise",
        required: false,
        status: "skipped",
        timestamp: "Not needed for this session",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Planning conversation guide",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 1 Dec, 6:30 PM",
      },
    ],
  },
  {
    id: 3,
    day: "Fri",
    date: "4",
    month: "Dec",
    subject: "Data Structures",
    title: "Trees, traversals and graph search",
    time: "2:00 to 3:30 PM",
    duration: 90,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "Trees and graphs Live Book",
        required: true,
        status: "not-started",
        timestamp: "Updated 1 Dec, 10:00 AM",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Traversal problem set",
        required: true,
        status: "not-started",
        timestamp: "Updated 1 Dec, 10:00 AM",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Traversal viva questions",
        required: true,
        status: "not-started",
        timestamp: "Updated 1 Dec, 10:00 AM",
      },
    ],
  },
  {
    id: 4,
    day: "Mon",
    date: "7",
    month: "Dec",
    subject: "Web Development",
    title: "Responsive layouts",
    time: "11:00 AM to 12:00 PM",
    duration: 60,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "Responsive layouts Live Book",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 1 Dec, 4:20 PM",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Responsive layout practice",
        required: true,
        status: "not-started",
        timestamp: "Updated 1 Dec, 4:30 PM",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Responsive design review",
        required: true,
        status: "not-started",
        timestamp: "Updated 1 Dec, 4:30 PM",
      },
    ],
  },
  {
    id: 5,
    day: "Tue",
    date: "8",
    month: "Dec",
    subject: "DBMS",
    title: "Joins and indexing",
    time: "10:30 to 11:30 AM",
    duration: 60,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "Joins and indexing Live Book",
        required: true,
        status: "not-started",
        timestamp: "Updated 2 Dec, 9:00 AM",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Query optimization problem set",
        required: true,
        status: "not-started",
        timestamp: "Updated 2 Dec, 9:00 AM",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Database design viva questions",
        required: true,
        status: "not-started",
        timestamp: "Updated 2 Dec, 9:00 AM",
      },
    ],
  },
  {
    id: 6,
    day: "Wed",
    date: "9",
    month: "Dec",
    subject: "Discrete Mathematics",
    title: "Graph coloring",
    time: "4:00 to 5:00 PM",
    duration: 60,
    items: [
      {
        id: "live-book",
        type: "Live Book",
        title: "Graph coloring Live Book",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 2 Dec, 11:10 AM",
      },
      {
        id: "assignment",
        type: "Assignment",
        title: "Graph coloring problem set",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 2 Dec, 11:25 AM",
      },
      {
        id: "assessment",
        type: "Mentor Assessment",
        title: "Graph theory viva questions",
        required: true,
        status: "prepared",
        timestamp: "Reviewed 2 Dec, 11:40 AM",
      },
    ],
  },
];

export function getSessionStatus(session: Session): Status {
  const requiredItems = session.items.filter((item) => item.required);
  if (session.items.some((item) => item.status === "needs-review")) return "Needs re-review";
  const preparedCount = requiredItems.filter((item) => item.status === "prepared").length;
  if (preparedCount === requiredItems.length) return "Ready";
  return preparedCount === 0 ? "Not started" : "In progress";
}

export function getPreparedCount(session: Session) {
  return session.items.filter((item) => item.required && item.status === "prepared").length;
}

export function getRequiredCount(session: Session) {
  return session.items.filter((item) => item.required).length;
}

export function updateSessionItem(
  sessions: Session[],
  sessionId: number,
  itemId: string,
  status: ItemStatus,
) {
  return sessions.map((session) =>
    session.id === sessionId
      ? {
          ...session,
          items: session.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  status,
                  timestamp: status === "prepared" ? "Reviewed today, 9:05 AM" : item.timestamp,
                }
              : item,
          ),
        }
      : session,
  );
}

export function prepareSessionRequiredItems(sessions: Session[], sessionId: number) {
  return sessions.map((session) =>
    session.id === sessionId
      ? {
          ...session,
          items: session.items.map((item) =>
            item.required && item.status === "not-started"
              ? { ...item, status: "prepared" as const, timestamp: "Reviewed today, 9:05 AM" }
              : item,
          ),
        }
      : session,
  );
}

function Icon({
  name,
  size = 16,
}: {
  name:
    | "calendar"
    | "list"
    | "search"
    | "clock"
    | "book"
    | "file"
    | "arrow"
    | "check-circle"
    | "circle";
  size?: number;
}) {
  const paths: Record<typeof name, ReactNode> = {
    calendar: (
      <>
        <path d="M4 2v3M12 2v3M2.5 6.5h13M3 4h12v11H3z" />
      </>
    ),
    list: (
      <>
        <path d="M6 4h8M6 8h8M6 12h8" />
        <circle cx="3" cy="4" r=".5" fill="currentColor" stroke="none" />
        <circle cx="3" cy="8" r=".5" fill="currentColor" stroke="none" />
        <circle cx="3" cy="12" r=".5" fill="currentColor" stroke="none" />
      </>
    ),
    search: (
      <>
        <circle cx="7" cy="7" r="4.25" />
        <path d="m10.2 10.2 3.3 3.3" />
      </>
    ),
    clock: (
      <>
        <circle cx="8" cy="8" r="5.25" />
        <path d="M8 4.8V8l2.4 1.4" />
      </>
    ),
    book: (
      <>
        <path d="M3.5 3.5h7A2.5 2.5 0 0 1 13 6v7H6a2.5 2.5 0 0 0-2.5 1z" />
        <path d="M3.5 3.5v10.7" />
      </>
    ),
    file: (
      <>
        <path d="M4 2.5h5l3 3v8H4z" />
        <path d="M9 2.5v3h3M6 8h4M6 10.5h4" />
      </>
    ),
    arrow: <path d="M3 8h9M9 5l3 3-3 3" />,
    "check-circle": (
      <>
        <circle cx="8" cy="8" r="5.25" />
        <path d="m5.5 8 1.6 1.6 3.4-3.5" />
      </>
    ),
    circle: <circle cx="8" cy="8" r="5.25" />,
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      height={size}
      viewBox="0 0 16 16"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}

function Sidebar({
  active,
  onNavigate,
}: {
  active: "sessions" | "preparation";
  onNavigate: (page: "sessions" | "preparation") => void;
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__primary">
        <img className="brand-logo" src="/assets/kalvium-logo.png" alt="Kalvium" />
        <nav className="sidebar__nav" aria-label="Main navigation">
          <button
            className={`nav-item${active === "sessions" ? " nav-item--active" : ""}`}
            onClick={() => onNavigate("sessions")}
          >
            <Icon name="calendar" />
            <span>Sessions</span>
          </button>
          <button
            className={`nav-item${active === "preparation" ? " nav-item--active" : ""}`}
            onClick={() => onNavigate("preparation")}
          >
            <Icon name="list" />
            <span>Preparation</span>
          </button>
        </nav>
      </div>
      <div className="mentor">
        <span className="mentor__avatar">M</span>
        <span>
          <strong>Mentor name</strong>
          <small>Mentor</small>
        </span>
      </div>
    </aside>
  );
}

function DateIndicator({
  session,
  compact = false,
}: {
  session: Pick<Session, "day" | "date" | "month">;
  compact?: boolean;
}) {
  return (
    <div
      className={`date-indicator${compact ? " date-indicator--compact" : ""}`}
      aria-label={`${session.day} ${session.date} ${session.month}`}
    >
      <span>{session.day}</span>
      <strong>{session.date}</strong>
      {!compact && <span>{session.month}</span>}
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const variant = status.toLowerCase().replaceAll(" ", "-");
  const icon =
    status === "Ready"
      ? "check-circle"
      : status === "Needs re-review"
        ? "book"
        : status === "In progress"
          ? "clock"
          : "circle";

  return (
    <span className={`status status--${variant}`}>
      <Icon name={icon} size={14} />
      {status}
    </span>
  );
}

function FilterTabs({ active, onChange }: { active: Filter; onChange: (filter: Filter) => void }) {
  const filters: Filter[] = ["All", "Needs attention", "Ready"];
  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter sessions">
      {filters.map((filter) => (
        <button
          aria-selected={active === filter}
          className={`filter-tab${active === filter ? " filter-tab--active" : ""}`}
          key={filter}
          onClick={() => onChange(filter)}
          role="tab"
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

function SessionRow({
  session,
  onView,
}: {
  session: DashboardSession;
  onView: (session: DashboardSession) => void;
}) {
  return (
    <button className="session-row" onClick={() => onView(session)}>
      <DateIndicator session={session} />
      <div className="session-row__identity">
        <div className="session-row__title">
          <strong>{session.subject}</strong>
          <span>{session.title}</span>
        </div>
        <span className="session-row__time">
          <Icon name="clock" size={14} />
          {session.time}
          <span aria-hidden="true">·</span>
          <span>{session.duration} min</span>
        </span>
      </div>
      <StatusBadge status={session.status} />
      <span className="action-button">View preparation</span>
    </button>
  );
}

function SummaryCard({
  count,
  label,
  variant,
  onClick,
}: {
  count: number;
  label: string;
  variant: "neutral" | "review" | "ready";
  onClick: () => void;
}) {
  return (
    <button className={`summary-card summary-card--${variant}`} onClick={onClick}>
      <strong>{count}</strong>
      <span>{label}</span>
    </button>
  );
}

function AttentionItem({
  title,
  detail,
  action,
  icon,
  onClick,
}: {
  title: string;
  detail: string;
  action: string;
  icon: "book" | "file";
  onClick: () => void;
}) {
  return (
    <article className="attention-item">
      <span className="attention-item__icon">
        <Icon name={icon} />
      </span>
      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
        <button className="text-action" onClick={onClick}>
          {action}
          <Icon name="arrow" size={14} />
        </button>
      </div>
    </article>
  );
}

function RightPanel({
  sessions,
  onFilter,
  onView,
}: {
  sessions: DashboardSession[];
  onFilter: (filter: Filter) => void;
  onView: (session: DashboardSession) => void;
}) {
  const attentionSessions = sessions.filter((session) => session.status !== "Ready");
  const readyCount = sessions.filter((session) => session.status === "Ready").length;

  return (
    <aside className="info-panel">
      <div className="summary-grid">
        <SummaryCard
          count={sessions.length}
          label="Upcoming"
          variant="neutral"
          onClick={() => onFilter("All")}
        />
        <SummaryCard
          count={attentionSessions.length}
          label="Needs attention"
          variant="review"
          onClick={() => onFilter("Needs attention")}
        />
        <SummaryCard
          count={readyCount}
          label="Ready"
          variant="ready"
          onClick={() => onFilter("Ready")}
        />
      </div>

      <section className="panel-section">
        <div className="panel-heading">
          <h2>Needs attention</h2>
          <button onClick={() => onFilter("Needs attention")}>
            {attentionSessions.length} {attentionSessions.length === 1 ? "session" : "sessions"}
          </button>
        </div>
        <div className="attention-list">
          {attentionSessions.slice(0, 3).map((session) => {
            const actionable =
              session.items.find((item) => item.status === "needs-review") ??
              session.items.find((item) => item.required && item.status === "not-started");
            const remaining = session.items.filter(
              (item) => item.required && item.status !== "prepared" && item.id !== actionable?.id,
            ).length;
            const needsReview = actionable?.status === "needs-review";
            return (
              <AttentionItem
                action={needsReview ? "Review changes" : "Prepare"}
                detail={`${session.subject}, ${session.day} ${session.date} ${session.month}${
                  remaining > 0 ? `, +${remaining} more ${remaining === 1 ? "item" : "items"}` : ""
                }`}
                icon={actionable?.type === "Assignment" ? "file" : "book"}
                key={session.id}
                onClick={() => onView(session)}
                title={`${actionable?.type ?? "Preparation"} ${
                  needsReview ? "needs re-review" : "not prepared"
                }`}
              />
            );
          })}
        </div>
        {attentionSessions.length > 3 && (
          <button className="more-link" onClick={() => onFilter("Needs attention")}>
            {attentionSessions.length - 3} more{" "}
            {attentionSessions.length - 3 === 1 ? "session needs" : "sessions need"} attention
          </button>
        )}
      </section>

      <section className="panel-section panel-section--coming">
        <h2>Coming up</h2>
        <div className="coming-list">
          {sessions.slice(0, 3).map((session, index) => (
            <button className="coming-row" key={session.id} onClick={() => onView(session)}>
              <DateIndicator session={session} compact />
              <span>
                <strong>{session.subject}</strong>
                <small>
                  {session.time}
                  {index === 0 ? ", today" : ""}
                </small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}

function ItemStatusBadge({ item }: { item: PreparationItem }) {
  const label =
    item.status === "prepared"
      ? "Prepared"
      : item.status === "needs-review"
        ? "Needs re-review"
        : item.status === "skipped"
          ? "Skipped"
          : "Not prepared";
  const modifier =
    item.status === "prepared"
      ? " item-status--prepared"
      : item.status === "needs-review"
        ? " item-status--review"
        : item.status === "skipped"
          ? " item-status--skipped"
          : "";

  return (
    <span className={`item-status${modifier}`}>
      {item.status === "prepared" ? (
        <CheckCircle2 aria-hidden="true" size={16} />
      ) : (
        <Circle aria-hidden="true" fill="currentColor" size={10} />
      )}
      {label}
    </span>
  );
}

function PreparationDrawer({
  session,
  onClose,
  onUpdateItem,
  onPrepareAll,
}: {
  session: Session;
  onClose: () => void;
  onUpdateItem: (itemId: string, status: ItemStatus) => void;
  onPrepareAll: () => void;
}) {
  const [view, setView] = useState<DrawerView>("preparation");
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const status = getSessionStatus(session);
  const requiredCount = getRequiredCount(session);
  const preparedCount = getPreparedCount(session);
  const activeItem = session.items.find((item) => item.id === activeItemId) ?? null;
  const reviewItem =
    activeItem?.status === "needs-review"
      ? activeItem
      : (session.items.find((item) => item.status === "needs-review") ?? null);

  useEffect(() => {
    document.body.classList.add("drawer-open");
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("drawer-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  const openReview = (item: PreparationItem) => {
    setActiveItemId(item.id);
    setView("review-changes");
  };

  const openItem = (item: PreparationItem) => {
    setActiveItemId(item.id);
    setView("item-detail");
  };

  const backToPreparation = () => {
    setActiveItemId(null);
    setView("preparation");
  };

  const renderTopBar = (label: string) => (
    <div className="review-changes__topbar">
      <button className="preparation-drawer__back" onClick={backToPreparation}>
        <ArrowLeft aria-hidden="true" size={20} />
        Back to preparation
      </button>
      <button aria-label={`Close ${label}`} className="preparation-drawer__close" onClick={onClose}>
        <X aria-hidden="true" size={24} strokeWidth={1.75} />
      </button>
    </div>
  );

  return (
    <div className="drawer-layer" role="presentation" onMouseDown={onClose}>
      <aside
        aria-label={`Preparation details for ${session.subject}`}
        aria-modal="true"
        className="preparation-drawer"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="preparation-drawer__scroll">
          {view === "review-changes" && reviewItem ? (
            <>
              {renderTopBar("review changes")}
              <div className="review-changes">
                <header className="review-changes__header">
                  <p>
                    {reviewItem.type}, {session.subject}
                  </p>
                  <h2>Review changes</h2>
                  <span>
                    {session.day}, {session.date} {session.month}, {session.time}
                  </span>
                </header>
                <div
                  className="review-versions"
                  aria-label={`${reviewItem.type} version comparison`}
                >
                  <article className="review-version">
                    <span>Your last review</span>
                    <strong>{reviewItem.previousVersion ?? "v1"}</strong>
                    <p>{reviewItem.previousTimestamp ?? "Previous review"}</p>
                  </article>
                  <ArrowRight aria-hidden="true" className="review-versions__arrow" size={24} />
                  <article className="review-version review-version--latest">
                    <span>Latest update</span>
                    <strong>{reviewItem.latestVersion ?? "v2"}</strong>
                    <p>{reviewItem.latestTimestamp ?? reviewItem.timestamp}</p>
                  </article>
                </div>
                <p className="review-changes__notice">
                  This {reviewItem.type} changed after you prepared it, so it needs another review.
                  Nothing else in this session changed.
                </p>
                <section className="review-changes__sections">
                  <h3>2 sections changed</h3>
                  <div className="review-change-list">
                    <article className="review-change">
                      <span className="review-change__badge review-change__badge--modified">
                        Modified
                      </span>
                      <div>
                        <h4>{reviewItem.modifiedTitle ?? "Updated guidance"}</h4>
                        <p>
                          {reviewItem.modifiedDescription ??
                            "Examples updated to use the latest preparation guidance."}
                        </p>
                      </div>
                    </article>
                    <article className="review-change">
                      <span className="review-change__badge review-change__badge--added">
                        Added
                      </span>
                      <div>
                        <h4>{reviewItem.addedTitle ?? "New worked example"}</h4>
                        <p>
                          {reviewItem.addedDescription ??
                            "A new worked example was added for this session."}
                        </p>
                      </div>
                    </article>
                  </div>
                </section>
              </div>
            </>
          ) : view === "item-detail" && activeItem ? (
            <>
              {renderTopBar(activeItem.type)}
              <div className="review-changes">
                <header className="review-changes__header">
                  <p>
                    {activeItem.type}, {session.subject}
                  </p>
                  <h2>{activeItem.title}</h2>
                  <span>{activeItem.timestamp}</span>
                </header>
                <div className="preparation-drawer__content">
                  <article className="preparation-drawer__card">
                    <div className="preparation-drawer__card-heading">
                      <p>{activeItem.required ? "Required preparation" : "Optional preparation"}</p>
                      <ItemStatusBadge item={activeItem} />
                    </div>
                    <h3>{activeItem.title}</h3>
                    <p className="preparation-drawer__updated">
                      This item is saved for {session.subject}.
                    </p>
                  </article>
                </div>
              </div>
            </>
          ) : (
            <>
              <header className="preparation-drawer__header">
                <div>
                  <p className="preparation-drawer__subject">{session.subject}</p>
                  <h2>{session.title}</h2>
                  <p className="preparation-drawer__date">
                    {session.day}, {session.date} {session.month}, {session.time}
                  </p>
                </div>
                <button
                  aria-label="Close preparation drawer"
                  autoFocus
                  className="preparation-drawer__close"
                  onClick={onClose}
                >
                  <X aria-hidden="true" size={24} strokeWidth={1.75} />
                </button>
              </header>
              <div className="preparation-drawer__content">
                <div
                  aria-live="polite"
                  className={`drawer-status drawer-status--${status.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {status === "Ready" ? (
                    <CheckCircle2 aria-hidden="true" size={16} />
                  ) : status === "In progress" ? (
                    <Clock3 aria-hidden="true" size={16} />
                  ) : (
                    <Circle aria-hidden="true" fill="currentColor" size={10} />
                  )}
                  {status}
                </div>
                <section className="drawer-progress" aria-labelledby="preparation-progress-heading">
                  <div className="drawer-progress__heading">
                    <h3 id="preparation-progress-heading">Preparation progress</h3>
                    <p>
                      {preparedCount} of {requiredCount} required items prepared
                    </p>
                  </div>
                  <div
                    aria-label={`${preparedCount} of ${requiredCount} preparation items completed`}
                    aria-valuemax={requiredCount}
                    aria-valuemin={0}
                    aria-valuenow={preparedCount}
                    className="drawer-progress__segments"
                    role="progressbar"
                  >
                    {Array.from({ length: requiredCount }, (_, index) => {
                      const requiredItem = session.items.filter((item) => item.required)[index];
                      return (
                        <span
                          className={
                            requiredItem.status === "needs-review"
                              ? "drawer-progress__segment--review"
                              : requiredItem.status === "prepared"
                                ? "drawer-progress__segment--done"
                                : ""
                          }
                          key={requiredItem.id}
                        />
                      );
                    })}
                  </div>
                </section>
                {status === "Ready" ? (
                  <div className="preparation-complete">
                    <section className="preparation-complete__message" aria-live="polite">
                      <span className="preparation-complete__message-icon">
                        <Check aria-hidden="true" size={28} strokeWidth={2} />
                      </span>
                      <div>
                        <h3>Preparation complete</h3>
                        <p>All required items are prepared. You are ready for this session.</p>
                      </div>
                    </section>
                    <div className="preparation-complete__list">
                      {session.items.map((item) => (
                        <article className="preparation-complete__item" key={item.id}>
                          <span
                            className={`preparation-complete__item-icon${
                              item.status === "skipped"
                                ? " preparation-complete__item-icon--skipped"
                                : ""
                            }`}
                          >
                            {item.status === "skipped" ? (
                              <Circle aria-hidden="true" fill="currentColor" size={10} />
                            ) : (
                              <Check aria-hidden="true" size={20} />
                            )}
                          </span>
                          <div className="preparation-complete__item-copy">
                            <h3>
                              {item.type}
                              {!item.required ? " (optional)" : ""}
                            </h3>
                            <p>{item.timestamp}</p>
                          </div>
                          {item.status === "skipped" ? (
                            <button
                              className="completion-item-action"
                              onClick={() => onUpdateItem(item.id, "prepared")}
                            >
                              Review optional
                            </button>
                          ) : (
                            <button
                              className="completion-item-action"
                              onClick={() => openItem(item)}
                            >
                              View
                            </button>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="preparation-drawer__items">
                    {session.items.map((item) => (
                      <article
                        className={`preparation-drawer__card${
                          item.status === "needs-review" ? " preparation-drawer__card--review" : ""
                        }`}
                        key={item.id}
                      >
                        <div className="preparation-drawer__card-heading">
                          <p>
                            {item.type}
                            {!item.required ? " (optional)" : ""}
                          </p>
                          <ItemStatusBadge item={item} />
                        </div>
                        <h3>{item.title}</h3>
                        <p className="preparation-drawer__updated">{item.timestamp}</p>
                        {item.status === "needs-review" ? (
                          <button
                            className="mark-prepared-button mark-prepared-button--review"
                            onClick={() => openReview(item)}
                          >
                            Review changes
                          </button>
                        ) : item.status === "not-started" ? (
                          <button
                            className="mark-prepared-button"
                            onClick={() => onUpdateItem(item.id, "prepared")}
                          >
                            <Check aria-hidden="true" size={18} />
                            Mark as prepared
                          </button>
                        ) : item.status === "skipped" ? (
                          <button
                            className="drawer-view-button"
                            onClick={() => onUpdateItem(item.id, "prepared")}
                          >
                            Review optional
                          </button>
                        ) : (
                          <button className="drawer-view-button" onClick={() => openItem(item)}>
                            View
                          </button>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <footer
          className={`preparation-drawer__footer${
            view === "review-changes"
              ? " preparation-drawer__footer--review"
              : view === "preparation" && status === "Ready"
                ? " preparation-drawer__footer--complete"
                : ""
          }`}
        >
          {view === "review-changes" && reviewItem ? (
            <>
              <button
                className="review-confirm-button"
                onClick={() => {
                  onUpdateItem(reviewItem.id, "prepared");
                  backToPreparation();
                }}
              >
                <Check aria-hidden="true" size={20} />
                Confirm review
              </button>
              <button className="review-open-button" onClick={() => openItem(reviewItem)}>
                <ExternalLink aria-hidden="true" size={20} />
                Open {reviewItem.type}
              </button>
            </>
          ) : view === "item-detail" ? (
            <>
              <button className="drawer-secondary-button" onClick={onClose}>
                Close
              </button>
              <button className="drawer-primary-button" onClick={backToPreparation}>
                <ArrowLeft aria-hidden="true" size={18} />
                Back to preparation
              </button>
            </>
          ) : status === "Ready" ? (
            <button className="preparation-complete__done" onClick={onClose}>
              Done
            </button>
          ) : (
            <>
              <button className="drawer-secondary-button" onClick={onClose}>
                Close
              </button>
              {reviewItem ? (
                <button
                  className="drawer-primary-button drawer-primary-button--review"
                  onClick={() => openReview(reviewItem)}
                >
                  Review changes
                </button>
              ) : (
                <button className="drawer-primary-button" onClick={onPrepareAll}>
                  <Check aria-hidden="true" size={18} />
                  Mark all as prepared
                </button>
              )}
            </>
          )}
        </footer>
      </aside>
    </div>
  );
}

export default function App() {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [activeNav, setActiveNav] = useState<"sessions" | "preparation">("sessions");
  const [drawerSessionId, setDrawerSessionId] = useState<number | null>(null);

  const dashboardSessions = useMemo<DashboardSession[]>(
    () => sessions.map((session) => ({ ...session, status: getSessionStatus(session) })),
    [sessions],
  );

  const filteredSessions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return dashboardSessions.filter((session) => {
      const matchesQuery =
        !normalizedQuery ||
        session.subject.toLowerCase().includes(normalizedQuery) ||
        session.title.toLowerCase().includes(normalizedQuery);
      const matchesFilter =
        filter === "All" ||
        (filter === "Ready" && session.status === "Ready") ||
        (filter === "Needs attention" && session.status !== "Ready");
      return matchesQuery && matchesFilter;
    });
  }, [dashboardSessions, filter, query]);

  const drawerSession = sessions.find((session) => session.id === drawerSessionId) ?? null;

  const openPreparation = (session: Pick<Session, "id">) => {
    setDrawerSessionId(session.id);
  };

  const updateItem = (sessionId: number, itemId: string, status: ItemStatus) => {
    setSessions((current) => updateSessionItem(current, sessionId, itemId, status));
  };

  const prepareAll = (sessionId: number) => {
    setSessions((current) => prepareSessionRequiredItems(current, sessionId));
  };

  const navigate = (destination: "sessions" | "preparation") => {
    setActiveNav(destination);
    if (destination === "sessions") {
      setDrawerSessionId(null);
      return;
    }
    const firstNeedsAttention =
      dashboardSessions.find((session) => session.status !== "Ready") ?? dashboardSessions[0];
    setDrawerSessionId(firstNeedsAttention.id);
  };

  const changeFilter = (nextFilter: Filter) => {
    setFilter(nextFilter);
    setActiveNav("sessions");
    setDrawerSessionId(null);
  };

  return (
    <div className="app-shell">
      <Sidebar active={activeNav} onNavigate={navigate} />
      <main className="sessions-main">
        <div className="search-bar">
          <Icon name="search" />
          <input
            aria-label="Search sessions by subject or title"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sessions"
            type="search"
            value={query}
          />
        </div>
        <div className="sessions-heading">
          <div>
            <span className="eyebrow">Mentor workspace</span>
            <h1>Upcoming sessions</h1>
          </div>
          <FilterTabs active={filter} onChange={setFilter} />
        </div>
        <div className="session-list" aria-live="polite">
          {filteredSessions.map((session) => (
            <SessionRow key={session.id} onView={openPreparation} session={session} />
          ))}
          {filteredSessions.length === 0 && (
            <div className="empty-state">
              <strong>No sessions found</strong>
              <span>Try a different search or filter.</span>
            </div>
          )}
        </div>
      </main>
      <RightPanel sessions={dashboardSessions} onFilter={changeFilter} onView={openPreparation} />
      {drawerSession && (
        <PreparationDrawer
          key={drawerSession.id}
          onClose={() => {
            setDrawerSessionId(null);
            setActiveNav("sessions");
          }}
          onPrepareAll={() => prepareAll(drawerSession.id)}
          onUpdateItem={(itemId, status) => updateItem(drawerSession.id, itemId, status)}
          session={drawerSession}
        />
      )}
    </div>
  );
}
