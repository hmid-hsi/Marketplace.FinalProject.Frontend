function Unexpand()
{
    document.getElementById('sidebar').classList.remove('expanded');
}
function Expanded()
{
    document.getElementById('sidebar').classList.add('expanded');
}
function TogglePass()
{
    document.getElementById('password').setAttribute('type', document.getElementById('password').getAttribute('type') === 'password' ? 'text' : 'password');
    document.getElementById('togglePas').setAttribute('class', document.getElementById('togglePas').getAttribute('class') === 'bi bi-eye' ? 'bi bi-eye-slash' : 'bi bi-eye');
}
function ToggleCPass()
{
    document.getElementById('cpassword').setAttribute('type', document.getElementById('cpassword').getAttribute('type') === 'password' ? 'text' : 'password');
    document.getElementById('toggleCPas').setAttribute('class', document.getElementById('toggleCPas').getAttribute('class') === 'bi bi-eye' ? 'bi bi-eye-slash' : 'bi bi-eye');
}
function ProductCheck(value, id)
{
    if (value == 0) {
        document.getElementById('Title').value = null;
        document.getElementById('CategoryTitle').value = 0;
        document.getElementById('Description').value = null;
        document.getElementById('Quantity').value = null;
        document.getElementById('UnitPrice').value = null;
        document.getElementById('Rate').value = null;
        document.getElementById('itemtitle').innerText = "Add Product";
        document.getElementById('sub').onclick = function () {AddProducts()};
    }
    if (value == 1) {
        document.getElementById('Title').value = document.getElementById(id).querySelector('.title').innerText;
        document.getElementById('CategoryTitle').value = document.getElementById(id).querySelector('.ct').innerText;
        document.getElementById('Description').value = document.getElementById(id).querySelector('.des').innerText;
        document.getElementById('Quantity').value = parseInt(document.getElementById(id).querySelector('.quantity').innerText);
        document.getElementById('UnitPrice').value = parseFloat(document.getElementById(id).querySelector('.up').innerText);
        document.getElementById('Rate').value = parseFloat(document.getElementById(id).querySelector('.rate').innerText);
        document.getElementById('itemtitle').innerText = "Edit Product";
        document.getElementById('sub').onclick = function () {EditProducts(id)};
    }
}
function AddProducts()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/Post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: document.getElementById("Title").value,
            categoryTitle: parseInt(document.getElementById("CategoryTitle").value),
            description: document.getElementById("Description").value,
            quantity: document.getElementById("Quantity").value,
            unitPrice: document.getElementById("UnitPrice").value,
            rate: document.getElementById("Rate").value
        })
    })
    .then(res => res.json())
    .then(response => {
        const item = document.createElement('tr');
        item.id = response.result.id;
        item.innerHTML = `<th scope="row">New</th><td class="title">${response.result.title}</td><td class="ct">${response.result.categoryTitle}</td><td class="des">${response.result.description}</td><td class="quantity">${response.result.quantity}</td><td class="up">${response.result.unitPrice}</td><td class="rate">${response.result.rate}</td><td><button type="button" class="btn btn-dark rounded-circle btn-sm" data-bs-toggle="modal" data-bs-target="#itemodal" onclick="ProductCheck(1, ${response.result.id})"><i class="bi bi-pencil-square"></i></button></td><td><button type="button" class="btn btn-dark rounded-circle btn-sm" onclick="DeleteProducts(${response.result.id})"><i class="bi bi-trash"></i></button></td>`;
        document.getElementById('productstable').append(item);
    })
}
function EditProducts(id)
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/Put", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            title: document.getElementById('Title').value,
            categoryTitle: parseInt(document.getElementById('CategoryTitle').value),
            description: document.getElementById('Description').value,
            quantity: document.getElementById('Quantity').value,
            unitPrice: document.getElementById('UnitPrice').value,
            rate: document.getElementById('Rate').value
        })
    })
    document.getElementById(id).querySelector('.title').innerText = document.getElementById('Title').value;
    document.getElementById(id).querySelector('.ct').innerText = parseInt(document.getElementById('CategoryTitle').value);
    document.getElementById(id).querySelector('.des').innerText = document.getElementById('Description').value;
    document.getElementById(id).querySelector('.quantity').innerText = document.getElementById('Quantity').value;
    document.getElementById(id).querySelector('.up').innerText = document.getElementById('UnitPrice').value;
    document.getElementById(id).querySelector('.rate').innerText = document.getElementById('Rate').value;
}
function DeleteProducts(id)
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/Delete", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id
        })
    })
    document.getElementById(id).remove();
}
function GetProducts()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        for (const product in response.result) {
            const item = document.createElement('tr');
            item.id = response.result[product].id;
            item.innerHTML = `<th scope="row">${response.result[product].id}</th><td class="title">${response.result[product].title}</td><td class="ct">${response.result[product].categoryTitle}</td><td class="des">${response.result[product].description}</td><td class="quantity">${response.result[product].quantity}</td><td class="up">${response.result[product].unitPrice}</td><td class="rate">${response.result[product].rate}</td><td><button type="button" class="btn btn-dark rounded-circle btn-sm" data-bs-toggle="modal" data-bs-target="#itemodal" onclick="ProductCheck(1, ${response.result[product].id})"><i class="bi bi-pencil-square"></i></button></td><td><button type="button" class="btn btn-dark rounded-circle btn-sm" onclick="DeleteProducts(${response.result[product].id})"><i class="bi bi-trash"></i></button></td>`;
            document.getElementById('productstable').append(item);
        }
    })
}
let AllProducts = []
function LoadProducts()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        for (const product in response.result) {
            const item = document.createElement('div');
            item.id = "p" + product;
            item.className = "col";
            item.innerHTML = `<a href="#" class="text-decoration-none" onclick="OpenProduct(${response.result[product].id})"><div class="card h-100"><img src="./${response.result[product].id}.jpg" class="card-img-top object-fit-scale bg-white p-4" height="280" alt="..."><div class="card-body"><h5 class="card-title">${response.result[product].title}</h5><p class="card-text">${response.result[product].description}</p><p class="fs-5 text-success">${response.result[product].unitPrice} $</p><a href="#" class="btn btn-outline-primary" onclick="AddCart(${response.result[product].id})">Add to card</a></div></div></a>`;
            document.getElementById('productslist').append(item);
            AllProducts[product] = response.result[product].title;
        }
    })
}
function LoadTopSellers()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        for (let i = 0; i < 4; i++) {
            const item = document.createElement('div');
            item.className = "col";
            item.innerHTML = `<a href="#" class="text-decoration-none" onclick="OpenProduct(${response.result[i].id})"><div class="card h-100"><img src="./${response.result[i].id}.jpg" class="card-img-top object-fit-scale bg-white p-4" height="280" alt="..."><div class="card-body"><h5 class="card-title">${response.result[i].title}</h5><p class="card-text">${response.result[i].description}</p><p class="fs-5 text-success">${response.result[i].unitPrice} $</p><a href="#" class="btn btn-outline-primary" onclick="AddCart(${response.result[i].id})">Add to card</a></div></div></a>`;
            document.getElementById('topsellers').append(item);
        }
    })
}
function LoadCProducts()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        count = 0;
        let carousel = document.createElement('div');
        carousel.className = "carousel-item active";
        let row = document.createElement('div');
        row.className = "row mx-2 mt-4";
        document.getElementById('cp').append(carousel);
        carousel.append(row);
        for (const product in response.result) {
            if (count == 4) {
                count = 0;
                carousel = document.createElement('div');
                carousel.className = "carousel-item";
                row = document.createElement('div');
                row.className = "row mx-2 mt-4";
                document.getElementById('cp').append(carousel);
                carousel.append(row);
            }
            const item = document.createElement('div');
            item.className = "col";
            item.innerHTML = `<a href="#" class="text-decoration-none" onclick="OpenProduct(${response.result[product].id})"><div class="card h-100"><img src="./${response.result[product].id}.jpg" class="card-img-top object-fit-scale bg-white p-4" height="280" alt="..."><div class="card-body"><h5 class="card-title">${response.result[product].title}</h5><p class="card-text">${response.result[product].description}</p><p class="fs-5 text-success">${response.result[product].unitPrice} $</p><a href="#" class="btn btn-outline-primary" onclick="AddCart(${response.result[product].id})">Add to card</a></div></div></a>`;
            row.append(item);
            count += 1;
        }
    })
}
function OpenProduct(pid)
{
    sessionStorage.setItem("product", pid);
    location = "./product.html";
}
function OpenCategory(item) {
    sessionStorage.setItem("category", item);
    location = "./categories.html";
}
function LoadProduct()
{
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        for (const item in response.result) {
            if (response.result[item].id == sessionStorage.getItem("product")) {
                document.querySelector('.pimage').src = "./" + response.result[item].id + ".jpg";
                document.getElementById('ptitle').innerText = response.result[item].title;
                document.getElementById('pdes').innerText = response.result[item].description;
                document.getElementById('pprice').innerText = response.result[item].unitPrice + " $";
                const prates = document.querySelectorAll('.prate');
                prates.forEach(el => {
                    el.innerText = response.result[item].rate;
                });
                const rates = document.querySelectorAll('.rate');
                rates.forEach(el => {
                    const stars = el.querySelectorAll('i');
                    for (const star in stars) {
                        if (response.result[item].rate - 1 >= star) {
                            stars[star].className = "bi bi-star-fill";
                        }
                    }
                });
                document.getElementById('adc').onclick = function () {AddCart(response.result[item].id)};
                document.getElementById('sub').onclick = function () {Comment(response.result[item].id)};
                Comments(response.result[item].id)
            }
        }
    })
}
function LoadCategories() {
    fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(res => res.json())
        .then(response => {
            for (const product in response.result) {
                if (response.result[product].categoryTitle == sessionStorage.getItem("category")) {
                    const item = document.createElement('div');
                    item.id = "p" + product;
                    item.className = "col";
                    item.innerHTML = `<a href="#" class="text-decoration-none" onclick="OpenProduct(${response.result[product].id})"><div class="card h-100"><img src="./${response.result[product].id}.jpg" class="card-img-top object-fit-scale bg-white p-4" height="280" alt="..."><div class="card-body"><h5 class="card-title">${response.result[product].title}</h5><p class="card-text">${response.result[product].description}</p><p class="fs-5 text-success">${response.result[product].unitPrice} $</p><a href="#" class="btn btn-outline-primary" onclick="AddCart(${response.result[product].id})">Add to card</a></div></div></a>`;
                    document.getElementById('productslist').append(item);
                }
            }
        })
}
function CheckComment()
{
    if (!getCookie("username")) {
        location = "./login.html";
    }
}
function Comment(pid)
{
    const token = localStorage.getItem("token");
    if (!token) {
        location.href = "./login.html";
        return;
    }

    fetch("https://localhost:7158/api/MarketPlaceComment/Post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            productId: parseInt(pid),
            commentValue: document.getElementById("comment").value
        })
    })
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(response => {
            const item = document.createElement("div");
            item.innerHTML = `
            <div>${response.result.userName}</div>
            <p>${response.result.commentValue}</p>
            <hr />
        `;
            document.getElementById("commentlist").append(item);
        })
        .catch(err => console.error("Comment error:", err));
}
function Comments(pid)
{
    fetch(`https://localhost:7158/api/MarketPlaceComment/GetAll/${pid}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    })
        .then(res => res.json())
        .then(response => {
            if (!response.success) {
                console.error("Server error:", response.message);
                return;
            }
            document.getElementById("commentlist").innerHTML = "";
            response.result.forEach(comment => {
                const item = document.createElement('div');
                item.innerHTML = `<div>${comment.userName}</div><p>${comment.commentValue}</p><hr>`;
                document.getElementById('commentlist').append(item);
            });
        })
        .catch(err => console.error("Get comments fetch error:", err));
}
function AddCart(pid)
{
    if (getCookie("token") != "") {
        const toastLiveExample = document.getElementById('addedToast')
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample)
        toastBootstrap.show()
        fetch("https://localhost:7158/api/MarketPlaceOrderDetail/Post", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + getCookie("token")
            },
            body: JSON.stringify({
                productId: pid,
                quantity: 1,
                discount: 0
            })
        })
    }
    else {
        location.href = "./login.html";
    }
}
function EditCart(pid, quant, task)
{
    if (task == 0) {
        if (quant-1 > 0) {
            fetch("https://localhost:7158/api/MarketPlaceOrderDetail/Put", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + getCookie("token")
                },
                body: JSON.stringify({
                    id: pid,
                    quantity: quant - 1
                })
            })
            location.reload()
        }
    }
    if (task == 1) {
        fetch("https://localhost:7158/api/MarketPlaceOrderDetail/Put", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + getCookie("token")
            },
            body: JSON.stringify({
                id: pid,
                quantity: quant + 1
            })
        })
        location.reload()
    }
}
function DeleteCart(id)
{
    fetch("https://localhost:7158/api/MarketPlaceOrderDetail/Delete", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + getCookie("token")
        },
        body: JSON.stringify({
            id: id
        })
    })
    location.reload()
}
function ClearCart()
{
    fetch("https://localhost:7158/api/MarketPlaceOrderDetail/GetAll", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + getCookie("token")
        }
    })
    .then(res => res.json())
    .then(response => {
        for (const item in response.result) {
            fetch("https://localhost:7158/api/MarketPlaceOrderDetail/Delete", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + getCookie("token")
                },
                body: JSON.stringify({
                    id: response.result[item].id
                })
            })
        }
        location.reload()
    })
}
async function LoadCarts()
{
    if (getCookie("token") != "") {
        let odf = await fetch("https://localhost:7158/api/MarketPlaceOrderDetail/GetAll", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + getCookie("token")
            }
        })
        let odfr = await odf.json()
        let pf = await fetch("https://localhost:7158/api/MarketPlaceProduct/GetAll", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
        let pfr = await pf.json()
        for (let i = 0; i < odfr.result.length; i++) {
            for (let ip = 0; ip < pfr.result.length; ip++) {
                if (odfr.result[i].productId == pfr.result[ip].id) {
                    const item = document.createElement('div');
                    item.className = "card mb-3 cc d-flex flex-row";
                    item.id = odfr.result[i].id;
                    item.innerHTML = `<img src="./${pfr.result[ip].id}.jpg" class="rounded-start object-fit-scale bg-white p-2" width="100" alt="..."><div class="card-body text-center d-flex justify-content-between"><h5 class="card-title d-inline-block text-truncate fs-4" style="max-width: 240px;">${pfr.result[ip].title}</h5><p class="text-light fs-4"><a href="#" onclick="EditCart(${odfr.result[i].id},${odfr.result[i].quantity},${1})"><i class="bi bi-plus text-light fs-6"></i></a> ${odfr.result[i].quantity} <a href="#"onclick="EditCart(${odfr.result[i].id},${odfr.result[i].quantity},${0})"><i class="bi bi-dash text-light fs-6"></i></a></p><p class="fs-4 text-success">${pfr.result[ip].unitPrice} $</p><button type="button" class="btn btn-dark rounded-circle" onclick="DeleteCart(${odfr.result[i].id})"><i class="bi bi-trash fs-5"></i></button></div>`;
                    document.getElementById('cartlist').append(item);
                    document.getElementById('fprice').innerText = parseFloat(document.getElementById('fprice').innerText) + pfr.result[ip].unitPrice * odfr.result[i].quantity + " $"
                }
            }
        }
    }
    else {
        location = "./login.html";
    }
}
function SignUp()
{
    if (document.getElementById("firstname").value != "" && document.getElementById("lastname").value != "" && document.getElementById("username").value != "" && document.getElementById("password").value != "" && document.getElementById("cpassword").value != "" && document.getElementById("cellphone").value != "" && document.getElementById("email").value != "" && document.getElementById("phonenumber").value != "" && document.getElementById("location").value != "") {
        fetch("https://localhost:7158/api/MarketPlaceUser/Register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstName: document.getElementById("firstname").value,
                lastName: document.getElementById("lastname").value,
                userName: document.getElementById("username").value,
                password: document.getElementById("password").value,
                confirmpassword: document.getElementById("cpassword").value,
                cellPhone: document.getElementById("cellphone").value,
                email: document.getElementById("email").value,
                phoneNumber: document.getElementById("phonenumber").value,
                location: document.getElementById("location").value
            })
        })
        .then(res => res.json())
        .then(response => {
            if (response.status = 200) {
                location = "./login.html";
            }
            else {
                document.getElementById("invalid").innerText = "Invalid value Please enter valid value";
                document.getElementById("invalid").classList.remove("d-none");
            }
        })
    }
    else {
        document.getElementById("invalid").innerText = "Please fill all fields";
        document.getElementById("invalid").classList.remove("d-none");
    }
}
function Login()
{
    if (document.getElementById("username").value != "" || document.getElementById("password").value != "") {
        fetch("https://localhost:7158/api/MarketPlaceAccount/Login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userName: document.getElementById("username").value,
                password: document.getElementById("password").value,
                rememberMe: document.getElementById("remember").checked
            })
        })
        .then(res => res.json())
        .then(response => {
            if (response.success) {
                if (document.getElementById("remember").checked) {
                    setCookie("token", response.data.token, 365);
                    setCookie("username", response.data.userName, 365);
                }
                else {
                    setCookie("token", response.data.token, 1);
                    setCookie("username", response.data.userName, 1);
                }
                window.location.href = "./index.html";
            }
            else {
                document.getElementById("invalid").innerText = "Invalid Username/Password please enter valid value";
                document.getElementById("invalid").classList.remove("d-none");
            }
        })
        .catch(err => {
            document.getElementById("invalid").innerText = err.message;
            document.getElementById("invalid").classList.remove("d-none");
        });
    }
    else {
        document.getElementById("invalid").innerText = "Please fill all fields";
        document.getElementById("invalid").classList.remove("d-none");
    }
}
function GetUsers()
{
    fetch("https://localhost:7158/api/MarketPlaceUser/GetUsers", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(response => {
        for (const user in response) {
            const item = document.createElement('tr');
            item.id = response[user].id;
            item.innerHTML = `<th scope="row">${response[user].id}</th><td class="fn">${response[user].firstName}</td><td class="ln">${response[user].lastName}</td><td class="username">${response[user].userName}</td><td class="cp">${response[user].cellPhone}</td><td class="pn">${response[user].phoneNumber}</td><td class="email">${response[user].email}</td><td class="location">${response[user].location}</td>`;
            document.getElementById('userstable').append(item);
        }
    })
}
function setCookie(cname, cvalue, exdays)
{
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}
function getCookie(cname)
{
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
function LoadCookie()
{
    if (getCookie("username") == "") {
        const item = document.createElement('a');
        item.href = "./login.html";
        item.className = "nav-link";
        item.innerHTML = `<i class="bi bi-person-circle fs-2"></i>`;
        document.getElementById('navbarSupportedContent').append(item);
    }
    else {
        const item = document.createElement('div');
        item.className = "dropdown";
        item.innerHTML = `<a class="dropdown-toggle nav-link" type="button" data-bs-toggle="dropdown" aria-expanded="false"><i class="bi bi-person-circle fs-2"></i></a><ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="./dashboard.html">Dashboard</a></li><li><a class="dropdown-item" href="#" onclick="DeleteCookie()"><i class="bi bi-door-open"></i> Logout</a></li></ul>`;
        document.getElementById('navbarSupportedContent').append(item);
    }
}
function DeleteCookie()
{
    setCookie("token", null, null)
    setCookie("username", null, null)
    if (location == "./index.html") {
        location.reload();
    }
    else {
        location = "./index.html";
    }
}
function Rate(rate)
{
    const stars = document.getElementById('rating').querySelectorAll('i');
    if (rate == 0 && stars[rate].className == "bi bi-star-fill") {
        for (const star in stars) {
            stars[star].className = "bi bi-star";
        }
    }
    else {
        for (const star in stars) {
            stars[star].className = "bi bi-star";
            if (rate >= star) {
                stars[star].className = "bi bi-star-fill";
            }
        }
    }
}
function LoadDashboard()
{
    document.getElementById('duser').innerHTML = " " + getCookie("username");
}
function LoadSearch()
{
    location = "./products.html";
}
function Search()
{
    for (let i = 0; i < AllProducts.length; i++) {
        if (AllProducts[i].toUpperCase().includes(document.getElementById('SB').value.toUpperCase())) {
            document.getElementById('p' + i).style.display = "";
        }
        else {
            document.getElementById('p' + i).style.display = "none";
        }
    }
}
function LoadChart()
{
    const ctx = document.getElementById('chart');

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
            datasets: [{
                label: '# of Votes',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: [
                    'rgb(255, 99, 132)',
                    'rgb(54, 162, 235)',
                    'rgb(255, 205, 86)'
                ],
                hoverOffset: 4
            }]
        }
    });
}