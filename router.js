const routes = {

    "/": "home",
    "/products": "products",
    "/cart": "cart"

};

window.addEventListener(
    "hashchange",
    loadPage
);

function loadPage() {

    const path =
        location.hash.slice(1) || "/";

    console.log(
        routes[path]
    );

}

loadPage();