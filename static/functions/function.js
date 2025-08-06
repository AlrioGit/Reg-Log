function PasswordViewQ(el) {
    button_password = document.getElementById("password-view");
    input_password = document.getElementById("password");

    if(input_password.type === "password") {
        input_password.type = "text";
        button_password.classList.add('bi-eye');
        button_password.classList.remove('bi-eye-slash')
    } else {
        input_password.type = "password";
        button_password.classList.add('bi-eye-slash');
        button_password.classList.remove('bi-eye')
    }
}

function CheckBox(event) {
    const fields = [
        document.getElementById("SoName"),
        document.getElementById("DataBirdDay"),
        document.getElementById("username"),
        password = document.getElementById("password")
    ];

    for (const field of fields) {
        if (field.value.trim() === "") {
            field.style.borderColor = "red";
            event.preventDefault();
        } else {
            field.style.borderColor = "green";
        }
    }
}

document.querySelectorAll('.box-massage a').forEach(Link => {
    const icon = Link.querySelector('i');

    Link.addEventListener('click', () => {
        document.querySelectorAll('.box-massage a i').forEach(ic => {
            if(ic.classList.contains('bi-chat-text-fill')) {
                ic.classList.replace('bi-chat-text-fill', 'bi-chat-text');
            }
            if(ic.classList.contains('bi-diamond-fill')) {
                ic.classList.replace('bi-diamond-fill', 'bi-diamond-half');
            }
            if(ic.classList.contains('bi-people-fill')) {
                ic.classList.replace('bi-people-fill', 'bi-people');
            }
            if(ic.classList.contains('bi-telephone-fill')) {
                ic.classList.replace('bi-telephone-fill', 'bi-telephone');
            }
            if(ic.classList.contains('bi-plus-circle-fill')) {
                ic.classList.replace('bi-plus-circle-fill', 'bi-plus-circle');
            }
        });
    })

    Link.addEventListener('click', () => {
        if(icon.classList.contains('bi-chat-text')) {
            icon.classList.replace('bi-chat-text', 'bi-chat-text-fill');
        }
        if(icon.classList.contains('bi-diamond-half')) {
            icon.classList.replace('bi-diamond-half', 'bi-diamond-fill');
        }
        if(icon.classList.contains('bi-people')) {
            icon.classList.replace('bi-people', 'bi-people-fill');
        }
        if(icon.classList.contains('bi-telephone')) {
            icon.classList.replace('bi-telephone', 'bi-telephone-fill');
        }
        if(icon.classList.contains('bi-plus-circle')) {
            icon.classList.replace('bi-plus-circle', 'bi-plus-circle-fill');
        }
    });
});

const messageIcons = document.querySelectorAll('.massageIcon');

messageIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        messageIcons.forEach(el => el.style.background = '');
        icon.style.background = 'rgba(70, 70, 70, 0.801)';
    });
});

var menu = document.getElementById('menu');
var menuBar = document.getElementById('btn-acc');
var listMenu = document.getElementById('listMenu');

menuBar.addEventListener('click', () => {
    menu.classList.toggle('show');
    listMenu.classList.toggle('bi-x-lg');
    listMenu.style.fontSize = '20px';
});

menuBar.addEventListener('click', () => {
    if(containerTwo.style.display === 'block') {
        containerTwo.style.display = 'none';
    } else {
        containerTwo.style.display = 'block';
    }
});

var containerTwo = document.getElementById('containerTwo');
containerTwo.addEventListener('click', () => {
    menu.classList.remove('show');
    containerTwo.style.display = 'none';
    listMenu.classList.remove('bi-x-lg');
    listMenu.style.fontSize = '25px';
})

window.addEventListener('DOMContentLoaded', () => {
    menu.classList.remove('hiden');
})

document.addEventListener('DOMContentLoaded', () => {
    containerHelloUser = document.getElementById('containerHelloUser');
    okHello = document.getElementById('okHello');

    if(localStorage.getItem('welcomeShown') !== 'true') {
        containerHelloUser.classList.remove('hiden');
    }

    okHello.addEventListener('click', () => {
        containerHelloUser.classList.add('hiden');
        localStorage.setItem('welcomeShown', 'true');
    });
});

logoutUser = document.getElementById('logoutUser');
containerLogout = document.getElementById('containerLogout');
notLogout = document.getElementById('notLogout');

logoutUser.addEventListener('click', () => {
    containerLogout.classList.remove('hiden');
});

notLogout.addEventListener('click', () => {
    containerLogout.classList.add('hiden');
});

document.querySelectorAll('.menu .menu-text').forEach(button => {
    var iconSet = button.querySelector('i');

    button.addEventListener('mouseenter', () => {
        if(iconSet.classList.contains('bi-gear')) {
            iconSet.classList.replace('bi-gear', 'bi-gear-fill')
        }
        if(iconSet.classList.contains('bi-star')) {
            iconSet.classList.replace('bi-star', 'bi-star-fill')
        }
        if(iconSet.classList.contains('bi-file-plus')) {
            iconSet.classList.replace('bi-file-plus', 'bi-file-plus-fill')
        }
    });
    button.addEventListener('mouseleave', () => {
        if(iconSet.classList.contains('bi-gear-fill')) {
            iconSet.classList.replace('bi-gear-fill', 'bi-gear')
        }
        if(iconSet.classList.contains('bi-star-fill')) {
            iconSet.classList.replace('bi-star-fill', 'bi-star')
        }
        if(iconSet.classList.contains('bi-file-plus-fill')) {
            iconSet.classList.replace('bi-file-plus-fill', 'bi-file-plus')
        }
    });
});