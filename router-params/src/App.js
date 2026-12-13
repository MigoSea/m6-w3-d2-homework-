import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const WIKI = "https://upload.wikimedia.org/wikipedia/commons";

const TV_APPS = [
  {
    id: "netflix",
    name: "Netflix",
    cls: "nf",
    src: `${WIKI}/6/69/Netflix_logo.svg`
  },
  {
    id: "hbomax",
    name: "HBO Max",
    cls: "hb",
    src: `${WIKI}/1/17/HBO_Max_Logo.svg`
  },
  {
    id: "hulu",
    name: "Hulu",
    cls: "hu",
    src: `${WIKI}/e/e4/Hulu_Logo.svg`
  },
  {
    id: "prime",
    name: "Prime Video",
    cls: "pr",
    src: `${WIKI}/f/f1/Prime_Video.png`
  }
];

export default function App() {
  return (
    <Router>
      <div className="container mt-4">
        <h2 className="mb-4" style={{ marginLeft: "40px" }}>
          TV APPS
        </h2>
        {TV_APPS.map(({ id, name, cls, src }) => (
          <Link key={id} to={`/${id}`}>
            <img className={cls} src={src} alt={name} />
          </Link>
        ))}

        <Switch>
          <Route path="/:id" children={<Child />} />
        </Switch>
      </div>
    </Router>
  );
}

function Child() {
  // Below this comment, there's one major key script missing
  let { id } = useParams();

  return (
    <div>
      <h3>You Selected:<span>{id}</span></h3>
    </div>
  );
}
