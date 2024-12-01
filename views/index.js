const createHomepageTemplate = () => /*html*/`
    <!DOCTYPE html>
    <html>
        <head>
        <script src="https://unpkg.com/htmx.org@2.0.3" integrity="sha384-0895/pl2MU10Hqc6jd4RvrthNlDiE9U1tWmX7WRESftEDRosgxNsQG/Ze9YMRzHq" crossorigin="anonymous"></script>

        <title>My Reading List</title>
        <script src="https://unpkg.com/htmx.org@1.9.12"></script>
        <link rel="stylesheet" href="/styles.css">
        </head>
        <body>
        <header>
            <h1>My Reading List</h1>
        </header>

        <main>
            <div class='search' style='text-align: center;'>
                <!-- keyup= trigger on any keyup, changed=only when input content has actually changed (ie: don't react to 'alt' key etc etc), delay=obvious -->
                <input
                    type='search'
                    name='search'
                    placeholder='Search books by title...'
                    hx-post='/books/search'
                    hx-trigger='keyup changed delay:300ms' 
                    hx-target='.book-list'
                >
            </div>
            <div class="book-list">
                <button hx-get='/books' hx-target='.book-list' hx-swap='innerHTML' >Show Books</button> <!-- fyi: 'hx-swap=innerHTML' is default -->
            </div>

            <div class="add-book-form">
            <h2>What do you want to read?</h2>
            <form 
                hx-post='/books' 
                hx-on::after-request='document.querySelector("form").reset()' 
                hx-target='.book-list ul' 
                hx-swap='beforeend'
            >
                <input 
                    type='text'
                    name='title'
                    placeholder='Title'
                    required
                >
                <input 
                    type='text'
                    name='author'
                    placeholder='Author'
                    required
                >
                <button>Add Book</button> <!-- fyi: a button's click action inside a form, submits the form (by default) -->
            </form>
            </div>
        </main>
        </body>
    </html>
`;

export default createHomepageTemplate;