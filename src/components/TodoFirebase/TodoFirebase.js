import { onValue, push, ref, remove, set } from 'firebase/database';
import { useEffect, useState } from 'react';
import styles from '../../App/App.module.css';
import { db } from '../../firebase';
import { Loader } from '../Loader/Loader';

// const TODOS_URL = 'http://localhost:3005/todos';

export const TodoFirebase = () => {
	const [todos, setTodos] = useState([]);
	// const [updateTodos, setUpdateTodos] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isCreating, setIsCreating] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [isUpdating, setIsUpdating] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [isSorting, setIsSorting] = useState(false);

	useEffect(() => {
		const todoDbRef = ref(db, 'todos');
		return onValue(todoDbRef, (snapshot) => {
			const loadedTodos = snapshot.val();
			console.log(loadedTodos);

			setTodos(loadedTodos || {});
			setIsLoading(false);
		});
	}, [isSorting]);

	const addTodo = () => {
		setIsLoading(true);
		setIsCreating(true);
		const text = prompt('Add Todo!');

		const todoDbRef = ref(db, 'todos');

		push(todoDbRef, {
			text: text,
		})
			.then((response) => {
				console.log('Add...', response);
			})
			.finally(() => setIsCreating(false));
	};

	const delTodo = (id) => {
		setIsLoading(true);
		setIsDeleting(true);

		const todoDbRef = ref(db, `todos/${id}`);

		remove(todoDbRef)
			.then((response) => {
				console.log('Deleting...', response);
			})
			.finally(() => {
				setIsLoading(false);
				setIsDeleting(false);
			});
	};

	const editTodo = (id) => {
		setIsLoading(true);
		setIsUpdating(true);

		const newText = prompt('Add new Todo!');
		const todoDbRef = ref(db, `todos/${id}`);

		set(todoDbRef, {
			text: newText,
		})
			.then((response) => {
				console.log('Updating...', response);
			})
			.finally(() => {
				setIsLoading(false);
				setIsUpdating(false);
			});
	};

	function sortTodos() {
		const sortedTodos = Object.values(todos).sort((a, b) =>
			a.text.localeCompare(b.text),
		);
		setTodos(sortedTodos);
		setIsSorting(true);
		return;
	}

	function filterTodos() {
		const updatedTodos = Object.values(todos).filter((todo) =>
			todo.text.includes(searchTerm),
		);
		setTodos(updatedTodos);
		setSearchTerm('');
	}

	return (
		<div className={styles.todoWrapper}>
			<h2 className={styles.todoHeader}>ToDo List - Firebase </h2>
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
					Добавить
				</button>

				<button type="button" onClick={filterTodos} disabled={!searchTerm}>
					Найти
				</button>

				<button type="button" onClick={sortTodos}>
					Сортировка
				</button>
			</div>

			<div>
				{isLoading ? (
					<Loader />
				) : (
					Object.entries(todos).map(([id, { text }]) => (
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
