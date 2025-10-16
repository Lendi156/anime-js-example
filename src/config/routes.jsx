import Home from "../pages/home";
import AnimateMethods from "../pages/animate-methods";
import TimelineMethods from "../pages/timeline-methods";
import AnimatableMethods from "../pages/animatable-methods";
import ScopeMethods from "../pages/scope-methods";
import Timer from "../pages/timer"
import Utilities from "../pages/utilities-example"
import Draggable from "../pages/draggable"


const routes = [
  {
    path: "/",
    title: 'Home',
    element: <Home />,
  },
  {
    path: "/01-animate-methods",
    title: "Animate Methods",
    element: <AnimateMethods />,
  },
  {
    path: "/02-timeline-methods",
    title: "Timeline Methods",
    element: <TimelineMethods />,
  },
  {
    path: "/03-animatable-methods",
    title: "Animatable Methods",
    element: <AnimatableMethods />,
  },
  {
    path: "/04-scope-methods",
    title: "Scope Methods",
    element: <ScopeMethods />,
  },
  {
    path: "/05-timer",
    title: "Timer",
    element: <Timer />,
  },
  {
    path: "/06-utilities",
    title: "Utilities",
    element: <Utilities />,
  },
   {
    path: "/07-draggable",
    title: "Draggable",
    element: <Draggable />,
  },
];

export default routes;