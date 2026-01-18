import { BrowserRouter } from 'react-router-dom';
import './App.css';

function App() {
	return (
		<BrowserRouter>
			<div className="h-full w-full bg-neutral-50 text-neutral-950 transition-colors dark:bg-neutral-950 dark:text-neutral-50">
				<div
					className={`flex h-full w-full flex-col items-center justify-center`}
				>
					<h1 className="text-7xl font-semibold">Work in progress!</h1>
					<h2 className="mt-4 text-4xl opacity-70">
						Regret the inconvenience!
					</h2>
				</div>
			</div>
		</BrowserRouter>
	);
}

export default App;
