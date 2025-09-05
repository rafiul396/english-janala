const putSynonym = (synom) => {
    const newSynom = synom.map((el) => `<span class="btn">${el}</span>`)
    return newSynom.join(" ");
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const pageLoader = (status) => {
    if(status === true){
        document.getElementById("page-loader").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }else {
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("page-loader").classList.add("hidden");
    }
}

const loadLessons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json()) // promise of json data
    .then(json => displayLesson(json.data))
};

const removeActive = () => {
    const pickAllBtn = document.querySelectorAll(".remove-active");
    // rmove active button by clicking any button
    pickAllBtn.forEach(btn => btn.classList.remove("active"))
    
}

const loadLevelWord = (id) => {
    pageLoader(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then(res => res.json())
    .then(data => {
        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        // console.log(clickBtn)
        clickBtn.classList.add("active")
        displayLevelWord(data.data)
    })
    
}



const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = "";

    if(words.length == 0){
        wordContainer.innerHTML = `
            <div class="text-center col-span-full rounded-xl py-10 space-y-6 font-bangla">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-xl font-medium text-gray-400">
                এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
            </p>
            <h2 class="font-bold text-4xl">
                নেক্সট Lesson এ যান
            </h2>
        </div>
        `;
        pageLoader(false)
        return;
    }

    words.forEach(word => {
        // console.log(word);
        const card = document.createElement('div');
        card.innerHTML = `
            <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4 h-full">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning / Pronounciation</p>
            <div class="font-bangla text-2xl font-medium">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারণ পাওয়া যায়নি"}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#BADEFF26] hover:bg-[#BADEFF80]">
                    <i class="fa-solid fa-circle-info"></i>
                </button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#BADEFF26] hover:bg-[#BADEFF80]">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
        </div>
        `
        wordContainer.append(card);
    })
    pageLoader(false)
}

const displayLesson = (lessons) => {
    // pick the level container from DOM    
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = "";
    
    // get into every lessons
    for(let lesson of lessons){
        // create element
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
                            <button id="lesson-btn-${lesson["level_no"]}" onclick="loadLevelWord(${lesson['level_no']})" class="btn btn-dash btn-primary remove-active">
                            <i class="fa-solid fa-book-open"></i>
                            Lesson - ${lesson['level_no']}
                        </button>
        `
        levelContainer.append(btnDiv);
    }
};

const loadWordDetail = async(id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
}

const displayWordDetails = (word) => {
    // console.log(word)
    const wordDetails = document.getElementById("details-container")
    console.log(wordDetails);

//     {
//   "status": true,
//   "message": "successfully fetched a word details",
//   "data": {
//     "word": "Market",
//     "meaning": "বাজার",
//     "pronunciation": "মার্কেট",
//     "level": 2,
//     "sentence": "I will go to the market to buy fruits.",
//     "points": 2,
//     "partsOfSpeech": "noun",
//     "synonyms": [
//       "bazaar",
//       "store",
//       "shop"
//     ],
//     "id": 101
//   }
// }
    
    wordDetails.innerHTML = `
        
                    <h2 class="font-bold">
                        ${word.word}(<i class="fa-solid fa-microphone-lines"></i>: ${word.pronunciation})
                    </h2>
                    <div>
                        <h2 class="font-bold">Meaning</h2>
                        <p class="text-gray-400">${word.meaning}</p>
                    </div>
                    <div>
                        <h2 class="font-bold">Example</h2>
                        <p class="text-gray-400">${word.sentence}</p>
                    </div>
                    <div class="">
                        <h2 class="font-bold">Synomym</h2>
                        <div>
                            ${putSynonym(word.synonyms)}
                        </div>
                    </div>
                
    `;
    document.getElementById("word_modal").showModal();
}

loadLessons();

document.getElementById("btn-search").addEventListener("click", () => {
    removeActive();
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    // console.log(searchValue);

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(word => {
        const allWords = word.data;
        const filterWord = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
        displayLevelWord(filterWord)
        
    }
    )
    
})