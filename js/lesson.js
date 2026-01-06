// PHONE CHECKER

const phoneInput = document.querySelector('#phone_input')
const phoneButton = document.querySelector('#phone_button')
const phoneResult = document.querySelector('#phone_result')

const regExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.innerHTML = 'OK'
        phoneResult.style.color = 'green'
    } else {
        phoneResult.innerHTML = 'ERROR'
        phoneResult.style.color = 'red'
    }
}


// TAB SLIDER

const tabContentBlocks = document.querySelectorAll('.tab_content_block')
const tabContentItems = document.querySelectorAll('.tab_content_item')
const tabContentItemsParent = document.querySelector('.tab_content_items')

let currentIndex = 0
let interval = null

const hideTabContent = () => {
    tabContentBlocks.forEach((block) => {
        block.style.display = 'none'
    })
    tabContentItems.forEach((item) => {
        item.classList.remove('tab_content_item_active')
    })
}

const showTabContent = (i = 0) => {
    hideTabContent()
    tabContentBlocks[i].style.display = 'block'
    tabContentItems[i].classList.add('tab_content_item_active')
    currentIndex = i
}

const startAutoSlider = () => {
    clearInterval(interval)
    interval = setInterval(() => {
        currentIndex++
        if (currentIndex >= tabContentBlocks.length) {
            currentIndex = 0
        }
        showTabContent(currentIndex)
    }, 3000)
}

showTabContent()
startAutoSlider()

tabContentItemsParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabContentItems.forEach((item, index) => {
            if (event.target === item) {
                showTabContent(index)
                startAutoSlider()
            }
        })
    }
}
