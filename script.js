/* Copyright © 2025 Jose Israel Castro. All rights reserved. */
document.addEventListener('DOMContentLoaded', function() {
    const ids = ["login_container", "left_pic", "right_pic", "featured", "box1", "box2", "box3", "box4", "box5"];

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); 
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('login_bt')
    var input = document.getElementById('pass_input')

    var correctPasswords = ['071425', '7142025']

    function tryLogin() {
        var password = input.value.trim()
        if (correctPasswords.includes(password)) {
            window.location.assign('./home.html')
        } else {
            alert('Invalid password, please try again.')
            input.value = ''
            input.focus()
        }
    }

    btn.addEventListener('click', function (e) {
        e.preventDefault()
        tryLogin()
    })

    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault()
            tryLogin()
        }
    })
})

document.querySelectorAll('.expandable').forEach(box => {
    const header = box.querySelector('#header')
    const content = box.querySelector('#content')

    box.style.maxHeight = header.offsetHeight + "px"
    box.style.overflow = "hidden"

    header.addEventListener('click', () => {
        if (box.classList.contains('expanded')) {
            box.style.maxHeight = header.offsetHeight + "px"
            box.classList.remove('expanded')
            setTimeout(() => {
                if (!box.classList.contains('expanded')) {
                    box.style.overflow = "hidden"
                }
            }, 500)
        } else {
            const expandedHeight = header.offsetHeight + content.scrollHeight
            box.style.maxHeight = expandedHeight + "px"
            box.classList.add('expanded')
            setTimeout(() => {
                if (box.classList.contains('expanded')) {
                    box.style.overflow = "visible"
                }
            }, 500)
        }
    })
})
/* Copyright © 2025 Jose Israel Castro. All rights reserved. */