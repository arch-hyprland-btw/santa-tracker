let lat = 0
let long = 0
let delivered = 0

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function logic() {
    while (true) {
        const d = new Date()
        const day = d.getDate()
        const month = d.getMonth() + 1

        if (month === 12 && day >= 24) break
        
        console.log("It's " + (12 - month) + " months and " + (24 - day) + " days until Santa comes!")
        await sleep(86400000)
    }

    while (true) {
        lat = Math.random() * 180 - 90
        long = Math.random() * 360 - 180
        delivered++
        await sleep(5000)
        console.log("Lat: " + lat + " Long: " + long + " Delivered: " + delivered)
    }
}

logic()
