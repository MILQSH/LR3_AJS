const BASE_URL = 'https://jsonplaceholder.' + 'typicode.com';

function sortPostsByTitleLength(posts) {
  return [...posts].sort((a, b) => b.title.length - a.title.length);
}

function sortCommentsByName(comments) {
  return [...comments].sort((a, b) => a.name.localeCompare(b.name));
}

function filterUserFields(users) {
  return users.map(({ id, name, username, email, phone }) => ({
    id,
    name,
    username,
    email,
    phone,
  }));
}

function filterUncompletedTodos(todos) {
  return todos.filter((todo) => !todo.completed);
}

function fetchWithCallback(endpoint, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', `${BASE_URL}${endpoint}`);
  xhr.responseType = 'json';

  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      callback(null, xhr.response);
    } else {
      callback(new Error(`Ошибка HTTP: ${xhr.status}`), null);
    }
  };

  xhr.onerror = () => {
    callback(new Error('Ошибка сети'), null);
  };

  xhr.send();
}

function getSortedPostsCallback(callback) {
  fetchWithCallback('/posts', (err, data) => {
    if (err) return callback(err, null);
    const sorted = sortPostsByTitleLength(data);
    callback(null, sorted);
  });
}

function getSortedCommentsCallback(callback) {
  fetchWithCallback('/comments', (err, data) => {
    if (err) return callback(err, null);
    const sorted = sortCommentsByName(data);
    callback(null, sorted);
  });
}

function fetchJson(endpoint) {
  return fetch(`${BASE_URL}${endpoint}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    return response.json();
  });
}

function getFilteredUsersPromise() {
  return fetchJson('/users').then((users) => filterUserFields(users));
}

function getUncompletedTodosPromise() {
  return fetchJson('/todos').then((todos) => filterUncompletedTodos(todos));
}

async function fetchJsonAsync(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return await response.json();
}

async function getSortedPostsAsync() {
  const posts = await fetchJsonAsync('/posts');
  return sortPostsByTitleLength(posts);
}

async function getSortedCommentsAsync() {
  const comments = await fetchJsonAsync('/comments');
  return sortCommentsByName(comments);
}

async function getFilteredUsersAsync() {
  const users = await fetchJsonAsync('/users');
  return filterUserFields(users);
}

async function getUncompletedTodosAsync() {
  const todos = await fetchJsonAsync('/todos');
  return filterUncompletedTodos(todos);
}

getSortedPostsCallback((err, data) => {
  if (err) console.error('Callback Posts Error:', err);
  else console.log('Callback Posts (top 3):', data.slice(0, 3));
});

getSortedCommentsCallback((err, data) => {
  if (err) console.error('Callback Comments Error:', err);
  else console.log('Callback Comments (top 3):', data.slice(0, 3));
});

getFilteredUsersPromise()
  .then((data) => console.log('Promise Users (top 3):', data.slice(0, 3)))
  .catch((err) => console.error('Promise Users Error:', err));

getUncompletedTodosPromise()
  .then((data) => console.log('Promise Todos (top 3):', data.slice(0, 3)))
  .catch((err) => console.error('Promise Todos Error:', err));

(async () => {
  try {
    const posts = await getSortedPostsAsync();
    console.log('Async Posts (top 3):', posts.slice(0, 3));

    const comments = await getSortedCommentsAsync();
    console.log('Async Comments (top 3):', comments.slice(0, 3));

    const users = await getFilteredUsersAsync();
    console.log('Async Users (top 3):', users.slice(0, 3));

    const todos = await getUncompletedTodosAsync();
    console.log('Async Todos (top 3):', todos.slice(0, 3));
  } catch (err) {
    console.error('Async/Await Error:', err);
  }
})();
