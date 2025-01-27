import { useState } from 'react'
import { TodoJsServer, TodoSimple } from '../components'
import styles from './App.module.css'

export const App = () => {
	const [toggle, setToggle] = useState(true);

	const handleClick = () => {
		setToggle(!toggle);
	};


	return (
		<>
			<button onClick={handleClick} className={styles.btn}>
				{toggle ? 'Todo list - JSON Placeholder' : 'Todo list - JSON Server'}
			</button>

			<div className={styles.container}>
				<div className={styles.app}>
					{toggle ? <TodoSimple />  : <TodoJsServer />}
					{/* <TodoFirebase /> */}
				</div>
			</div>
		</>
	);
};
