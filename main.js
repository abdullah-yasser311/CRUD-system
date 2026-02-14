let titlee = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let category = document.getElementById('category');
let count = document.getElementById('count');
let submit = document.getElementById('submit');
let deletall = document.getElementById('deletall')




function gettotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.backgroundColor = 'green'
    }
    else {
        total.innerHTML = '';
        total.style.backgroundColor = 'red'
    }
}


let info;
if (localStorage.product != null) {
    info = JSON.parse(localStorage.product);
} else {
    info = [];
}
let mood = 'creat';
let tmp;
submit.onclick = function () {
    let newprod = {
        title: title.value,
        count: count.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        category: category.value,
        total: total.innerHTML,
    }
    if (title.value != '' && price.value != '' && newprod.count < 100) {
        if (mood === 'creat') {
            if (newprod.count > 1) {
                for (let i = 0; i < newprod.count; i++) {
                    info.push(newprod);
                }
                showdata()
            } else {
                info.push(newprod);

            }

        } else {
            info[tmp] = newprod;
            mood = 'creat';
            submit.innerHTML = 'creat';
            count.style.display = 'block';
            category.style.width = '45%'


        }
        cleardata()

    }

    localStorage.setItem('product', JSON.stringify(info));
    gettotal()
    showdata()
}
function cleardata() {
    title.value = '';
    count.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    category.value = '';
    total.innerHTML = '';

}

function showdata() {
    let table = '';
    for (let i = 0; i < info.length; i++) {
        table += `         
           <tr>
                <td>${i}</td>
                <td>${info[i].title}</td>
                <td>${info[i].price}</td>
                <td>${info[i].taxes}</td>
                <td>${info[i].ads}</td>
                <td>${info[i].discount}</td>
                <td>${info[i].total}</td>
                <td>${info[i].category}</td>
                <td><button onclick="updateelement(${[i]})" id="update">update</button></td>
                <td><button onclick="deletelement(${[i]})" id="delete">delete</button></td>

            </tr>
`

    }
    document.getElementById('tbody').innerHTML = table;
    if (info.length > 0) {
        deletall.innerHTML = ` 
         <button onclick="deletalll()">delete all</button>
`
    }
    else {
        deletall.innerHTML = '';

    }
}
showdata();

function deletelement(i) {
    info.splice(i, 1);
    localStorage.product = JSON.stringify(info);
    showdata()
}

function deletalll() {
    localStorage.clear()
    info.splice(0)
    showdata();

}
function updateelement(i) {
    title.value = info[i].title;
    price.value = info[i].price;
    taxes.value = info[i].taxes;
    discount.value = info[i].discount;
    category.value = info[i].category;

    submit.innerHTML = 'update';
    count.style.display = 'none';
    category.style.width = '100%';
    tmp = i;
    mood = 'update';
    scroll(
        {
            top: 0,
            behavior: 'smooth'
        }
    )
    gettotal()
    showdata()
}


let searchmoode = 'title'
function getsearchmoode(id) {
    let search = document.getElementById('search');

    if (id == 'searchbytitle') {
        searchmoode = 'title';
        search.placeholder = 'search by title'
    } else {
        searchmoode = 'category'
        search.placeholder = 'search by category'

    }
    search.focus()
    search.value = '';
    showdata();

}


function showsearch(value) {
    let table = '';
    if (searchmoode == 'title') {
        for (let i = 0; i < info.length; i++) {
            if (info[i].title.includes(value)) {
                table += `         
           <tr>
                <td>${i}</td>
                <td>${info[i].title}</td>
                <td>${info[i].price}</td>
                <td>${info[i].taxes}</td>
                <td>${info[i].ads}</td>
                <td>${info[i].discount}</td>
                <td>${info[i].total}</td>
                <td>${info[i].category}</td>
                <td><button onclick="updateelement(${[i]})" id="update">update</button></td>
                <td><button onclick="deletelement(${[i]})" id="delete">delete</button></td>

            </tr>
`

            }
        }
    } else {
        for (let i = 0; i < info.length; i++) {
            if (info[i].category.includes(value)) {
                table += `         
           <tr>
                <td>${i}</td>
                <td>${info[i].title}</td>
                <td>${info[i].price}</td>
                <td>${info[i].taxes}</td>
                <td>${info[i].ads}</td>
                <td>${info[i].discount}</td>
                <td>${info[i].total}</td>
                <td>${info[i].category}</td>
                <td><button onclick="updateelement(${[i]})" id="update">update</button></td>
                <td><button onclick="deletelement(${[i]})" id="delete">delete</button></td>

            </tr>
`

            }
        }
    }
    document.getElementById('tbody').innerHTML = table;

}