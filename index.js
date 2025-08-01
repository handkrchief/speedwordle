let wordList = ["apple", "bread", "crane", "sweep", "light", "yalksdfkla"]; // small starter list could be expanded or maybe adapted to a json
let currentWord = "";
let timerInterval;
let score = 0;

function buildEditableBoxes(wordLength) {
    $('#wordBoxes').empty();
    for (let i = 0; i < wordLength; i++) {
        $('#wordBoxes').append('<input type="text" maxlength="1" class="letter-box text-center" />');
    };

    // Autofocus first box
    $('#wordBoxes input:first').focus();

    // Only allow A-Z, auto-move to next box
    $('#wordBoxes').on('input', '.letter-box', function () {
        let val = $(this).val().toUpperCase();

        // Replace value with uppercase letter if valid
        if (/^[A-Z]$/.test(val)) {
            $(this).val(val);
            $(this).next('.letter-box').focus();
        } else {
            $(this).val(''); // Clear if invalid character
        }
    });

    $('#wordBoxes').on('keydown', '.letter-box', function (e) {
        if (e.key === 'Backspace' && $(this).val() === '') {
            $(this).prev('.letter-box').focus();
        }
    });
}

function resetGame() {
    // Clear inputs
    $('#wordBoxes').empty();
    $('#guessHistory').empty();

    // Rebuild input boxes for the current word
    buildEditableBoxes(currentWord.length);
}


$('#startGameBtn').on('click', function () {
    // Pick a random word
    currentWord = wordList[Math.floor(Math.random() * wordList.length)];

    // Show game area, hide intro
    $('#instructions, #startGameBtn').hide();
    $('#gameArea').show();

    // Display empty boxes for the word
    buildEditableBoxes(currentWord.length);

    // Start countdown
    timer = 60;
    $('#timer').text(timer);

    timerInterval = setInterval(() => {
        timer--;
        $('#timer').text(timer);
        if (timer <= 0) {
            clearInterval(timerInterval);
            alert(`Time's up!\nYour final score: ${score}`);
            location.reload();
        }
    }, 1000);
});

function submitGuess(guess) {
    // verifies the input length is the size of the word
    if (guess.length !== currentWord.length) {
        $('#errorArea').text(`Guess must be ${currentWord.length} letters.`);
        $('#errorArea').show();
        setTimeout(() => $('#errorArea').fadeOut(), 3000);
        return;
    };

    const guessRow = $('<div class="guess-row mb-2"></div>');

    // checks the input guess against the word for positioning
    for (let i = 0; i < currentWord.length; i++) {
        const box = $('<span class="box"></span>');
        const letter = guess[i];

        box.text(letter.toUpperCase());

        if (letter === currentWord[i]) {
            box.addClass('bg-success text-white');
        } else if (currentWord.includes(letter)) {
            box.addClass('bg-warning text-dark');
        } else {
            box.addClass('bg-secondary text-white');
        }

        guessRow.append(box);
    };

    $('#guessHistory').append(guessRow);

    if (guess === currentWord) {
        score++;
        $('#scoreDisplay').text(`Score: ${score}`);
        currentWord = getNewWord(currentWord);
        resetGame();
    } else {
        // clear inputs
        $('#wordBoxes input').val('');
        $('#wordBoxes input:first').focus();
    };
};

$(document).on('keydown', function (e) {
    if (e.key === 'Enter') {
        const guess = [];
        $('#wordBoxes input').each(function () {
            guess.push($(this).val().toLowerCase());
        });
        submitGuess(guess.join(''));
    };
});

function getNewWord(previousWord = "") {
    let newWord;
    if (wordList.length > 1) {
        do {
            newWord = wordList[Math.floor(Math.random() * wordList.length)];
        } while (newWord === previousWord);
    } else {
        newWord = wordList[Math.floor(Math.random() * wordList.length)];
    }
    return newWord;
};

