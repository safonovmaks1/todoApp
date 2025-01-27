import { useEffect, useState } from 'react'
import styles from '../../App/App.module.css'
import { Loader } from '../Loader/Loader'

const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';

export const TodoSimple = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);

		fetch(TODOS_URL)
			.then((loadedData) => loadedData.json())
			.then((loadedTodos) => {
				setTodos(loadedTodos);
			})
			.finally(() => setIsLoading(false));
	}, []);

	return (
		<>
			<h2 className={styles.todoHeader}>ToDo List - JSON Placeholder </h2>

			<div className={styles.todoBody}>
				{isLoading ? (
					<Loader />
				) : (
					todos.map(({ id, title }) => (
						<div key={id} className={styles.todoItem}>
							<span>{title}</span>
						</div>
					))
				)}
			</div>
		</>
	);
};
