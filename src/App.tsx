import {
  useEffect,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Device from "./screens/device";
import Login from "./screens/login";
import Logs from "./screens/logs";
import Monitor from "./screens/monitor";
import Overview from "./screens/overview";
import Pending from "./screens/pending";
import Prediction from "./screens/prediction";
import Recommendations from "./screens/recommendations";
import Risk from "./screens/risk";
import Security from "./screens/security";

type Screen =
  | "device"
  | "login"
  | "logs"
  | "monitor"
  | "overview"
  | "pending"
  | "prediction"
  | "recommendations"
  | "risk"
  | "security";

const screens: Record<Screen, () => React.JSX.Element> = {
  device: Device,
  login: Login,
  logs: Logs,
  monitor: Monitor,
  overview: Overview,
  pending: Pending,
  prediction: Prediction,
  recommendations: Recommendations,
  risk: Risk,
  security: Security,
};

const destinations: Record<string, Screen> = {
  // Shared account and primary navigation.
  "28:4680": "login",
  "28:4683": "login",
  "28:4686": "login",
  "28:4689": "login",
  "28:4692": "login",
  "28:4695": "login",
  "28:4698": "login",
  "28:4701": "login",
  "28:4726": "login",
  "28:4653": "overview",
  "4:7198": "security",
  "4:8280": "security",
  "4:9142": "security",
  "4:9981": "security",
  "23:27": "overview",
  "23:1142": "overview",
  "23:1146": "security",
  "23:2257": "overview",
  "23:2261": "security",
  "28:3763": "overview",
  "28:3767": "security",
  "28:4735": "security",

  // Device and record links.
  "4:7231": "device",
  "4:8313": "device",
  "4:10014": "device",
  "23:69": "device",
  "23:1184": "device",
  "23:3401": "device",
  "28:3805": "device",
  "4:7248": "logs",
  "4:8330": "logs",
  "4:9192": "logs",
  "4:10031": "logs",
  "4:10778": "logs",
  "4:8233": "logs",
  "4:9095": "logs",
  "4:9934": "logs",
  "23:89": "logs",
  "23:2319": "logs",
  "28:3825": "logs",
  "28:4612": "logs",
  "28:4793": "logs",
  "28:5795": "logs",

  // Topology states and panel controls.
  "4:8185": "risk",
  "4:8234": "risk",
  "4:9215": "risk",
  "4:10754": "risk",
  "23:3369": "risk",
  "23:3535": "risk",
  "23:3607": "risk",
  "28:4671": "risk",
  "28:4818": "risk",
  "4:8246": "pending",
  "28:4773": "pending",
  "28:5743": "pending",
  "28:5796": "pending",
  "28:5810": "pending",
  "4:9139": "monitor",
  "4:9910": "monitor",
  "4:11104": "monitor",
  "4:11107": "monitor",
  "4:8277": "overview",
  "4:9978": "overview",
  "4:10990": "overview",
  "4:10993": "overview",
  "4:11224": "overview",
  "4:11227": "overview",
  "28:4536": "overview",
  "28:4538": "overview",

  // Analysis paths.
  "28:4674": "prediction",
  "28:4677": "prediction",
  "4:9071": "recommendations",
  "23:3665": "recommendations",
  "28:4586": "recommendations",
};

const isScreen = (value: string): value is Screen => value in screens;

const screenNames: Record<Screen, string> = {
  device: "Detail zariadenia",
  login: "Prihlásenie",
  logs: "Bezpečnostné záznamy",
  monitor: "Monitorovanie siete",
  overview: "Prehľad siete",
  pending: "Nedostatok údajov",
  prediction: "Predikcia vývoja",
  recommendations: "Odporúčania",
  risk: "Vysoké riziko",
  security: "Prehľad bezpečnosti",
};

function screenFromHash(): Screen {
  const value = window.location.hash.slice(1);
  return isScreen(value) ? value : "recommendations";
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(screenFromHash);
  const CurrentScreen = screens[screen];

  const navigate = (next: Screen) => {
    setScreen(next);
    window.history.replaceState(null, "", `#${next}`);
    window.scrollTo({ top: 0, left: 0 });
  };

  useEffect(() => {
    const onHashChange = () => setScreen(screenFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${screenNames[screen]} | Netwatch`;
  }, [screen]);

  useEffect(() => {
    const interactiveNodes = document.querySelectorAll<HTMLElement>("[data-node-id]");

    interactiveNodes.forEach((element) => {
      if (!destinations[element.dataset.nodeId ?? ""]) return;
      if (!element.matches("a, button, input, select, textarea, [tabindex]")) {
        element.tabIndex = 0;
        element.setAttribute("role", "link");
      }
      if (!element.getAttribute("aria-label")) {
        const label = element.dataset.name || element.textContent?.trim().replace(/\s+/g, " ");
        if (label) element.setAttribute("aria-label", label.slice(0, 120));
      }
    });
  }, [screen]);

  const destinationFromTarget = (target: HTMLElement | null, boundary: HTMLElement) => {
    let element = target;
    while (element && element !== boundary) {
      const destination = destinations[element.dataset.nodeId ?? ""];
      if (destination) return destination;
      element = element.parentElement;
    }
    return null;
  };

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const destination = destinationFromTarget(event.target as HTMLElement, event.currentTarget);
    if (!destination) return;
    event.preventDefault();
    navigate(destination);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = event.target as HTMLElement;
    if (target.matches("input, textarea, select")) return;
    const destination = destinationFromTarget(target, event.currentTarget);
    if (!destination) return;
    event.preventDefault();
    navigate(destination);
  };

  return (
    <div
      className="prototype-router"
      onClickCapture={handleClick}
      onKeyDownCapture={handleKeyDown}
      aria-label={screenNames[screen]}
    >
      <a className="skip-link" href="#main-content">
        Preskočiť na hlavný obsah
      </a>
      <div id="main-content" role="main" tabIndex={-1}>
        <CurrentScreen />
      </div>
    </div>
  );
}
