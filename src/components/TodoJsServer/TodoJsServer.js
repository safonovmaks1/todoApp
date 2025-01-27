import { useEffect, useState } from 'react'
import styles from '../../App/App.module.css'
import { Loader } from '../Loader/Loader'

const TODOS_URL = 'http://localhost:3005/todos';

export const TodoJsServer = () => {
	const [todos, setTodos] = useState([]);
	const [updateTodos, setUpdateTodos] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isCreating, setIsCreating] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [isUpdating, setIsUpdating] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [isSorting, setIsSorting] = useState(false);

	useEffect(() => {
		setIsLoading(true);

		fetch(TODOS_URL)
			.then((responce) => responce.json())
			.then((loadedTodos) => {
				setTodos(loadedTodos);
			})
			.finally(() => setIsLoading(false));
	}, [updateTodos, isSorting]);

	const addTodo = () => {
		setIsCreating(true);
		const text = prompt('Add Todo!');

		fetch(TODOS_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				id: Math.random().toString(),
				text: text,
			}),
		})
			.then((response) => response.json())
			.then((newTodo) => {
				setTodos([...todos, newTodo]);
				setUpdateTodos(!updateTodos);
			})
			.finally(() => {
				setIsCreating(false);
			});
	};

	const delTodo = (id) => {
		setIsDeleting(true);

		fetch(`${TODOS_URL}/${id}`, {
			method: 'DELETE',
		})
			.then((response) => response.json())
			.then(() => {
				const updatedTodos = todos.filter((todo) => todo.id !== id);
				setTodos(updatedTodos);
			})
			.finally(() => setIsDeleting(false));
	};

	const editTodo = (id) => {
		setIsUpdating(true);
		const newText = prompt('Add new Todo!');

		fetch(`${TODOS_URL}/${id}`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ text: newText }),
		})
			.then((response) => response.json())
			.then(() => {
				const updatedTodos = todos.map((todo) =>
					todo.id === id ? { ...todo, text: newText } : todo,
				);
				setTodos(updatedTodos);
			})
			.finally(() => setIsUpdating(false));
	};

	function sortTodos() {
		const sortedTodos = [...todos].sort((a, b) => a.text.localeCompare(b.text));
		setTodos(sortedTodos);
		setIsSorting(true);
		return;
	};

	function filterTodos() {
		const updatedTodos = todos.filter((todo) => todo.text.includes(searchTerm));
		setTodos(updatedTodos);
		setSearchTerm('');
	};

	return (
		<div>
			<h2 className={styles.todoHeader}>ToDo List - JSON Server </h2>
			<div>
				<input
					type="text"
					className={styles.field}
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					placeholder="Введите название дела для поиска"
				/>
			</div>

			<div className={styles.btnControl}>
				<button type="button" disabled={isCreating} onClick={addTodo}>
					Add
				</button>

				<button type="button" onClick={filterTodos} disabled={!searchTerm}>
					Найти
				</button>

				<button type="button" onClick={sortTodos}>
					Отсортировать по алфавиту
				</button>
			</div>

			<div>
				{isLoading ? (
					<Loader />
				) :  (
					todos.map(({ id, text }) => (
						<div key={id} className={styles.todoItem}>
							<span>{text}</span>
							<div className={styles.btnBox}>
								<button
									className={styles.btnEdit}
									onClick={() => editTodo(id)}
									disabled={isUpdating}>
									Edit
								</button>
								<button
									className={styles.btnDel}
									onClick={() => delTodo(id)}
									disabled={isDeleting}>
									x
								</button>
							</div>
						</div>
					))
				)}
			</div>
		</div>
	);
};
