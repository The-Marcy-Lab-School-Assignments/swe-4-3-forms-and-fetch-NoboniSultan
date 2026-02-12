# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```

**Your Answer:**
The problem is that the first `.then()` creates the JSON promise but doesn’t return it. So the next `.then()` doesn’t get any data and logs `undefined`. We fix it by returning `response.json()`.
```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw Error("Fetch failed.");
    return response.json(); // return is needed
  })
  .then((data) => {
    console.log(data); // now it works
  })
  .catch((error) => console.error(error.message));
```

## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**
When you open the file using `file://`, the browser doesn’t treat it like a real website, so modules and `fetch()` requests get blocked for security reasons (CORS). Instead, you should run the project with a development server like ***Live Server*** or ***Vite***.

## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**
We check `response.ok` because `fetch()` doesn’t throw an error for things like ***404*** or ***500*** errors. It only throws errors if the internet is down or something breaks completely. So checking `ok` helps catch bad HTTP responses.
#### Example:
```js
const response = await fetch(url);

if (!response.ok) {
  throw Error("Request failed!");
}

const data = await response.json();
```



## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```

**Your Answer:**
```js
const getJoke = async () => {
  try {
    const response = await fetch(`https://v2.jokeapi.dev/joke/Programming?type=twopart`);
  if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
  }
  const data = await response.json();
  return {data, error: null};
} catch (error) {
  return {data: null, error};
};
```


## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener('submit', (event) => {
  const name = form.elements.name.value;
  document.querySelector('#output').textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?

**Your Answer:**
The issue is that the form reloads the page when you click submit, so the output disappears right away. You need `event.preventDefault()` to stop the reload.

#### Example

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.name.value;
  document.querySelector("#output").textContent = name;
});
```


## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

- A. Parse the response body with `await response.json()`
- B. Call `event.preventDefault()` to stop the page from reloading
- C. Check `response.ok` and throw an error if the response failed
- D. Update the DOM with the Pokemon's data
- E. Add a `'submit'` event listener to the form
- F. Handle errors in the `catch` block (display an error message)
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- I. Reset the form with `form.reset()`
- J. Create the HTML form with a name input and output elements for displaying results

**Your Answer:**
Correct sequence:
- **J** Create the HTML form
- **E** Add submit event listener
- **B** Prevent page reload
- **G** Get Pokémon name from input
- **H** Fetch Pokémon data
- **C** Check if response is ok
- **A** Convert response to JSON
