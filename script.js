const fogoArray = []
const fireColorsPaletteRed = [{"r":7,"g":7,"b":7},{"r":31,"g":7,"b":7},{"r":47,"g":15,"b":7},{"r":71,"g":15,"b":7},{"r":87,"g":23,"b":7},{"r":103,"g":31,"b":7},{"r":119,"g":31,"b":7},{"r":143,"g":39,"b":7},{"r":159,"g":47,"b":7},{"r":175,"g":63,"b":7},{"r":191,"g":71,"b":7},{"r":199,"g":71,"b":7},{"r":223,"g":79,"b":7},{"r":223,"g":87,"b":7},{"r":223,"g":87,"b":7},{"r":215,"g":95,"b":7},{"r":215,"g":95,"b":7},{"r":215,"g":103,"b":15},{"r":207,"g":111,"b":15},{"r":207,"g":119,"b":15},{"r":207,"g":127,"b":15},{"r":207,"g":135,"b":23},{"r":199,"g":135,"b":23},{"r":199,"g":143,"b":23},{"r":199,"g":151,"b":31},{"r":191,"g":159,"b":31},{"r":191,"g":159,"b":31},{"r":191,"g":167,"b":39},{"r":191,"g":167,"b":39},{"r":191,"g":175,"b":47},{"r":183,"g":175,"b":47},{"r":183,"g":183,"b":47},{"r":183,"g":183,"b":55},{"r":207,"g":207,"b":111},{"r":223,"g":223,"b":159},{"r":239,"g":239,"b":199},{"r":255,"g":255,"b":255}];

const board = document.querySelector(".container")

const fireWidith = 10
const fireHeight= 10

function start(){
criaEstruturaFogo()
criarFonteFogo()
renderFogo()
//setInterval(calculaPropagacaoFogo(), 1000);
setInterval(() => {
    calculaPropagacaoFogo()
}, 1000);


}

function criaEstruturaFogo(){
    const numeroPixels = fireWidith * fireHeight
    for (let f = 0; f < numeroPixels; f++) {
        fogoArray[f] = 0
        
    }
}

function calculaPropagacaoFogo(){
    for (let colum = 0; colum < fireWidith; colum++) {
        for (let row = 0; row < fireHeight; row++) {
            const pixelIndex = colum + (fireWidith * row)

            updateFireperPixel(pixelIndex)
        }
        
    }
    renderFogo()
}


function updateFireperPixel(pixelAtual){
    const pixelBaixo = pixelAtual + fireWidith
    if(pixelBaixo >= fireHeight * fireHeight){
        return
    }

    const decay = 1
    const intensidade = fogoArray[pixelBaixo]
    const newIntensi = intensidade - decay


    fogoArray[pixelAtual] = newIntensi
}

function renderFogo(){

    
    let html = '<table cellpadding=0 cellspacing=0>'
        for (let l = 0; l < fireHeight; l++) {
            html += "<tr>"
            for (let c = 0; c < fireWidith; c++) {
                
                const pixelIndex = c + (fireHeight * l)
                const fireInsensity = fogoArray[pixelIndex]

                let color = fireColorsPaletteRed[fireInsensity]
                let colorString = `${color.r},${color.g}, ${color.b}`

                html += `<td style="background-color: rgb(${colorString})">`
                    html+= `<div class="pixel-index"> ${pixelIndex} </div>`
                    html+= fireInsensity
                html += "</td>"
                
            }

            html += "</tr>"
            
        }

    html += '</table>'

    board.innerHTML = html
}

function criarFonteFogo(){
    for (let colum = 0; colum < fireWidith; colum++) {
        const overFlowPixel = fireWidith * fireHeight
        const pxlIndex =(overFlowPixel - fireWidith) + colum
        
        fogoArray[pxlIndex] = 36
    }
}


start()