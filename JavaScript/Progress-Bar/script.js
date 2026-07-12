// Progress Bar

const progress = document.querySelector('.progress')
const progressLabel = document.querySelector('.progressLabel')
const btn = document.querySelector('.start')

const handleClick = () => {
    
    btn.disabled= true
    let value = 0
    
    progress.style.width = '0%'
    progressLabel.innerText = '0%'
    
    let interval;
    
    interval = setInterval(() => {
        value = value + 10
        progress.style.width = `${value}%`
        progressLabel.innerText = `${value}%`

        if (value >= 100) {
            clearInterval(interval)
            btn.disabled = false
        }

    }, 1000)
}

btn.addEventListener('click', handleClick)