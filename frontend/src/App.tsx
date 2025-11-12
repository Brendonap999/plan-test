import './App.css';
import { ImportNewNeos } from './components/ImportNewNeos';
import { Analysis } from './components/analysis/Analysis';

function Home() {
  return (
    <div className="flex flex-col gap-10">
      <ImportNewNeos />
      <Analysis />
    </div>
  );
}

export default Home;
