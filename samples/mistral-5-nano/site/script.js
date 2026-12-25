(() => {
  'use strict';

  const words = [
    'VELVET', 'STATIC', 'NORTH', 'GLASS', 'ORBIT', 'HOLLOW', 'IRON', 'SILENT',
    'DEEP', 'ZERO', 'NIGHT', 'CROSS', 'SIGNAL', 'ECHO', 'CIPHER', 'STORM',
    'RANGE', 'BLACK', 'PROTOCOL', 'SHEL', 'RELAY', 'VEIL', 'ARCHIVE', 'LINE',
    'NOMAD', 'ORACLE', 'WIRE', 'MIRROR', 'FALLOW', 'HARBOR', 'MISTRAL'
  ];

  const prefixes = words.slice(0, 18);
  const suffixes = ['RANGE', 'SHEL', 'STORM', 'BREW', 'RELAY', 'VEIL', 'LINE', 'FLOW', 'ARCHIVE'];
  const storageKey = 'signal-archive-saved-names';
  const maxSavedNames = 8;

  const nameDisplay = document.querySelector('#generated-name');
  const patternDisplay = document.querySelector('#name-pattern');
  const seedDisplay = document.querySelector('#name-seed');
  const messageDisplay = document.querySelector('#console-message');
  const generateButton = document.querySelector('#generate-button');
  const copyButton = document.querySelector('#copy-button');
  const saveButton = document.querySelector('#save-button');
  const historyItems = document.querySelector('#history-items');
  const historyCount = document.querySelector('#history-count');
  const wordCloud = document.querySelector('#word-cloud');
  const wordCount = document.querySelector('#word-count');

  let currentName = 'VELVET STATIC';
  let currentPattern = 'TWO WORDS';
  let animationTimer;
  let messageTimer;
  let savedNames = loadSavedNames();

  function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function makeSeed() {
    const bytes = new Uint8Array(3);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      bytes.forEach((_, index) => {
        bytes[index] = Math.floor(Math.random() * 256);
      });
    }
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0').toUpperCase()).join('');
    return `${hex.slice(0, 4)}—${hex.slice(4)}`;
  }

  function makeName(preferredWord = null) {
    const roll = Math.random();
    let pattern;
    let name;

    if (preferredWord) {
      pattern = roll < 0.5 ? 'SINGLE WORD' : 'TWO WORDS';
      if (pattern === 'SINGLE WORD') {
        name = preferredWord;
      } else {
        const otherWord = randomItem(words.filter((word) => word !== preferredWord));
        name = Math.random() < 0.5 ? `${preferredWord} ${otherWord}` : `${otherWord} ${preferredWord}`;
      }
    } else if (roll < 0.3) {
      pattern = 'SINGLE WORD';
      name = randomItem(prefixes);
    } else if (roll < 0.65) {
      pattern = 'COMPOUND';
      name = `${randomItem(prefixes)}${randomItem(suffixes)}`;
    } else {
      pattern = 'TWO WORDS';
      const firstWord = randomItem(words);
      const secondWord = randomItem(words.filter((word) => word !== firstWord));
      name = `${firstWord} ${secondWord}`;
    }

    return { name, pattern };
  }

  function setMessage(text, duration = 2600) {
    window.clearTimeout(messageTimer);
    messageDisplay.textContent = text;
    messageTimer = window.setTimeout(() => {
      messageDisplay.textContent = 'READY FOR A NEW DESIGNATION';
    }, duration);
  }

  function generateName(preferredWord = null) {
    const result = makeName(preferredWord);
    currentName = result.name;
    currentPattern = result.pattern;

    window.clearTimeout(animationTimer);
    nameDisplay.classList.add('changing');
    animationTimer = window.setTimeout(() => {
      nameDisplay.textContent = currentName;
      patternDisplay.textContent = currentPattern;
      seedDisplay.textContent = makeSeed();
      nameDisplay.classList.remove('changing');
    }, 120);

    setMessage(preferredWord ? `WORD BANK SELECTION / ${preferredWord}` : 'NEW DESIGNATION GENERATED');
  }

  function loadSavedNames() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(stored) ? stored.filter((name) => typeof name === 'string').slice(0, maxSavedNames) : [];
    } catch (error) {
      return [];
    }
  }

  function persistSavedNames() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedNames));
    } catch (error) {
      setMessage('LOCAL STORAGE UNAVAILABLE / NAME STILL GENERATED', 3200);
    }
  }

  function renderHistory() {
    historyItems.replaceChildren();
    historyCount.textContent = `${String(savedNames.length).padStart(2, '0')} SAVED`;

    if (!savedNames.length) {
      const empty = document.createElement('span');
      empty.className = 'history-empty';
      empty.textContent = 'Saved names will appear here.';
      historyItems.append(empty);
      return;
    }

    savedNames.forEach((name) => {
      const button = document.createElement('button');
      button.className = 'history-name';
      button.type = 'button';
      button.textContent = name;
      button.title = `Restore ${name}`;
      button.addEventListener('click', () => {
        currentName = name;
        nameDisplay.textContent = name;
        patternDisplay.textContent = 'SAVED DESIGNATION';
        seedDisplay.textContent = makeSeed();
        setMessage(`RESTORED / ${name}`);
      });
      historyItems.append(button);
    });
  }

  async function copyName() {
    try {
      await navigator.clipboard.writeText(currentName);
      setMessage(`COPIED / ${currentName}`);
    } catch (error) {
      const textArea = document.createElement('textarea');
      textArea.value = currentName;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.append(textArea);
      textArea.select();
      const copied = document.execCommand('copy');
      textArea.remove();
      setMessage(copied ? `COPIED / ${currentName}` : 'COPY UNAVAILABLE / SELECT THE NAME');
    }
  }

  function saveName() {
    if (!savedNames.includes(currentName)) {
      savedNames.unshift(currentName);
      savedNames = savedNames.slice(0, maxSavedNames);
      persistSavedNames();
      renderHistory();
      setMessage(`SAVED / ${currentName}`);
    } else {
      setMessage(`ALREADY SAVED / ${currentName}`);
    }
  }

  function buildWordCloud() {
    wordCount.textContent = words.length;
    words.forEach((word) => {
      const chip = document.createElement('button');
      chip.className = 'word-chip';
      chip.type = 'button';
      chip.textContent = word;
      chip.title = `Generate a name using ${word}`;
      chip.addEventListener('click', () => generateName(word));
      wordCloud.append(chip);
    });
  }

  generateButton.addEventListener('click', () => generateName());
  copyButton.addEventListener('click', copyName);
  saveButton.addEventListener('click', saveName);

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
    if (!isTyping && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'g') {
      event.preventDefault();
      generateName();
    }
  });

  buildWordCloud();
  renderHistory();
})();
