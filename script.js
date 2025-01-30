var chessBoard = document.querySelector('.chessboard')
pieceMovingMode = false;
movinPieceBoxNumber = '';
blackToMove = false;
var board = 
{
    '00': 'black-rook',   '01': 'black-knight',   '02': 'black-bishop',   '03': 'black-queen',   '04': 'black-king',   '05': 'black-bishop',   '06': 'black-knight',   '07': 'black-rook',
    '10': 'black-pawn',    '11': 'black-pawn',      '12': 'black-pawn',      '13': 'black-pawn',      '14': 'black-pawn',      '15': 'black-pawn',      '16': 'black-pawn',      '17': 'black-pawn',
    '20': '',              '21': '',                '22': '',                '23': '',                '24': '',                '25': '',                '26': '',                '27': '',
    '30': '',              '31': '',                '32': '',                '33': '',                '34': '',                '35': '',                '36': '',                '37': '',
    '40': '',              '41': '',                '42': '',                '43': '',                '44': '',                '45': '',                '46': '',                '47': '',
    '50': '',              '51': '',                '52': '',                '53': '',                '54': '',                '55': '',                '56': '',                '57': '',
    '60': 'white-pawn',    '61': 'white-pawn',      '62': 'white-pawn',      '63': 'white-pawn',      '64': 'white-pawn',      '65': 'white-pawn',      '66': 'white-pawn',      '67': 'white-pawn',
    '70': 'white-rook',    '71': 'white-knight',    '72': 'white-bishop',    '73': 'white-queen',    '74': 'white-king',    '75': 'white-bishop',    '76': 'white-knight',    '77': 'white-rook'
}


function makeChessBoard() {
    var whiteColor = false; // to keep track of chess box color
    for(let i = 0; i<8; i++) 
    {
        var row = document.createElement('div')
        row.classList.add('row')
        row.classList.add(`row${i}`)

        for(let j = 0; j<8; j++)
        {
            var box = document.createElement('div')
            box.classList.add('box')
            box.classList.add(`box${i}${j}`)
            if (whiteColor)
            {
                if (j%2 == 0)
                    box.classList.add('white')
                else
                    box.classList.add('black')
            }
            else 
            {
                if (j%2 == 0)
                    box.classList.add('black')
                else
                    box.classList.add('white')
            }
        
            row.appendChild(box)
        }
        chessBoard.appendChild(row)
        whiteColor = !whiteColor
    }
}

function putPiece(path, i, j) 
{
    var box = getBox(i, j);

    // check if previous image exist then remove it
    var previousImage = box.querySelector('img')
    if (previousImage)
    {
        previousImage.remove();
    }
    // create new image and put it
    var img = document.createElement('img');
    img.src = path;
    img.setAttribute('draggable', 'true')
    img.addEventListener('dragstart', function(event) {
        event.dataTransfer.setData('text',  `${i}${j}`)
    })
    box.appendChild(img)
}


function getBox(i, j)
{
    return chessBoard.querySelector(`.box${i}${j}`)
}
function getRow(i) 
{
    return chessBoard.querySelector(`.row${i}`) 
}

function drawPieces()
{
    removeAllPieces();
    for(let i = 0; i<8; i++)
    {
        for(let j = 0; j<8; j++)
        {
            let piece = board[`${i}${j}`]
            if (piece!=='')
                putPiece(`images/${piece}.png`, i, j)
        }
    }
}
function removeAllPieces() 
{
    var images = document.querySelectorAll('img')
    images.forEach((img)=> {
        img.remove();
    })
}


function getBoxNumber(box) 
{
    let list= box.classList;

    for (let className of list)
    {
        if (className.includes('box') && className.length > 3)
            return className.slice(-2)
    }
}

makeChessBoard()
drawPieces()
applyEventListeners()


function applyEventListeners() 
{
    var boxes = document.querySelectorAll('.box');
    for (var box of boxes) 
    {

        box.addEventListener('dragover', function(event) {
            event.preventDefault();
        })

        box.addEventListener('drop', function(event) {
            event.preventDefault();
            var boxId = event.dataTransfer.getData("text");
            var box = document.querySelector(`.box${boxId}`)
            img = box.firstElementChild
            event.currentTarget.appendChild(img);
        })
    }
}


function getBoxthroughBoxNumber(boxNumber) 
{
    let i = parseInt(boxNumber[0])
    let j = parseInt(boxNumber[1])
    return getBox(i, j)
}

function whichPieceInBox(box) 
{
    let boxNumber = getBoxNumber(box)
    return board[boxNumber];
}


// Will check that the color of piece that has been chosen to move is same color whose turn is right now
// for example if it is white's turn and the box that has been passed contains the white color then it will return true and same for black
function selectedPieceColorCheck(boxNumber)
{
    let piece = board[boxNumber]
    console.log('piece')
    return (piece.includes('white') && !blackToMove) || (blackToMove && piece.includes('black'))
}


// returns whether provided box is white or black
function boxWhiteOrBlack(boxNumber)
{
    x = boxNumber[0]
    y = boxNumber[1]

    if ((x % 2 == 0 && y % 2 == 0) || (x %2 !=0 && y % 2 !=0))
        return 'black'
    else return 'white'
}

function movePiece(initialSquare, finalSquare) 
{

    board[finalSquare] =  board[initialSquare]
    board[initialSquare] = ''
    drawPieces();
    
}

