document.addEventListener('DOMContentLoaded', () => {
  // 五道情境式心理測驗題庫
  const quizQuestions = [
    {
      number: 'Q1',
      question: 'Q1. 如果今天完全屬於妳，妳會如何度過？',
      options: [
        { key: 'A', text: '漫步異國街道' },
        { key: 'B', text: '展開未知旅程' },
        { key: 'C', text: '享受獨處時光' }
      ]
    },
    {
      number: 'Q2',
      question: 'Q2. 面對生活中的未知，妳通常會？',
      options: [
        { key: 'A', text: '保持優雅從容' },
        { key: 'B', text: '勇敢迎接挑戰' },
        { key: 'C', text: '靜下心來思考' }
      ]
    },
    {
      number: 'Q3',
      question: 'Q3. 哪一個畫面最令妳心動？',
      options: [
        { key: 'A', text: '浪漫的城市街景' },
        { key: 'B', text: '遼闊的荒野夕陽' },
        { key: 'C', text: '灑落陽光的窗邊' }
      ]
    },
    {
      number: 'Q4',
      question: 'Q4. 妳最希望擁有哪一種力量？',
      options: [
        { key: 'A', text: '自信' },
        { key: 'B', text: '自由' },
        { key: 'C', text: '平靜' }
      ]
    },
    {
      number: 'Q5',
      question: 'Q5. 此刻，妳最想對自己說什麼？',
      options: [
        { key: 'A', text: '相信自己的魅力' },
        { key: 'B', text: '勇敢做自己' },
        { key: 'C', text: '允許自己慢下來' }
      ]
    }
  ];

  // 女神與專屬香水解析資料庫（A -> 優雅女神, B -> 自由女神, C -> 靜謐女神）
  const goddessResults = {
    A: {
      goddessZh: '優雅女神',
      goddessEn: 'GODDESS OF ELEGANCE',
      scentEn: 'HER SIGNATURE',
      scentZh: '優雅自信 · 從容不迫的法式風骨',
      cardImg: 'images/card-elegance.png',
      bottleImg: 'images/her-signature.png',
      productLink: 'her-signature.html',
      description:
        '妳的內在棲息著一位從容篤定的「優雅女神」。妳不需要刻意迎合或提高音量，舉手投足間自帶柔和卻堅定的光芒。妳懂得欣賞生活中的細膩質感，在任何時刻都能保持屬於自己的步調。',
      notes: '前調：佛手柑、白桃 ｜ 中調：大馬士革白玫瑰、鳶尾花 ｜ 後調：白麝香、喀什米爾木'
    },
    B: {
      goddessZh: '自由女神',
      goddessEn: 'GODDESS OF FREEDOM',
      scentEn: 'WILD AMBER',
      scentZh: '自由不羈 · 忠於直覺的溫熱力量',
      cardImg: 'images/card-freedom.png',
      bottleImg: 'images/wild-amber.png',
      productLink: 'wild-amber.html',
      description:
        '妳的靈魂深處住著一位無畏探索的「自由女神」。妳不願被世俗框架與單一標籤所馴服，渴望遼闊的風景與真實的體驗。當妳忠於直覺前行時，那份不被束縛的生命張力正是妳最迷人的魅力。',
      notes: '前調：粉紅胡椒、苦橙 ｜ 中調：黃金琥珀、岩蘭草 ｜ 後調：雪松、廣藿香、零陵香豆'
    },
    C: {
      goddessZh: '靜謐女神',
      goddessEn: 'GODDESS OF SERENITY',
      scentEn: 'SILK & SOUL',
      scentZh: '溫柔純粹 · 與自己和解的靜謐時光',
      cardImg: 'images/card-serenity.png',
      bottleImg: 'images/silk-soul.png',
      productLink: 'silk-soul.html',
      description:
        '妳的內心守護著一位溫柔純粹的「靜謐女神」。在紛擾的世界裡，妳懂得將溫柔留給自己，傾聽內在最細微的情緒波動。允許自己慢下來、與自己和平共處，是妳最動人的療癒力量。',
      notes: '前調：白茶、無花果葉 ｜ 中調：橙花、小花茉莉 ｜ 後調：檀香、絲絨麝香'
    }
  };

  // 狀態變數（使用陣列紀錄每題選擇，返回修改時不重複累計分數）
  let currentQuestionIndex = 0;
  let userAnswers = new Array(quizQuestions.length).fill(null);
  let computedWinner = null;
  let cardFlipped = false;

  // 階段區塊元素
  const stageIntro = document.getElementById('stage-intro');
  const stageQuiz = document.getElementById('stage-quiz');
  const stageCards = document.getElementById('stage-cards');
  const stageResult = document.getElementById('stage-result');

  // 測驗 DOM 元素
  const startQuizBtn = document.getElementById('btn-start-quiz');
  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizPercentLabel = document.getElementById('quiz-percent-label');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizQuestionBox = document.getElementById('quiz-question-box');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptionsContainer = document.getElementById('quiz-options-container');
  const prevQuestionBtn = document.getElementById('btn-prev-question');

  // 卡牌與結果 DOM 元素
  const cardItems = document.querySelectorAll('.oracle-card-item');
  const restartAllBtn = document.getElementById('btn-restart-oracle');

  // 柔和轉場切換階段
  function switchStage(targetStage) {
    const allStages = [stageIntro, stageQuiz, stageCards, stageResult];
    allStages.forEach(sec => {
      if (sec) {
        sec.classList.remove('visible');
        sec.classList.remove('active');
      }
    });

    if (targetStage) {
      targetStage.classList.add('active');
      // 強制重繪以觸發淡入過渡
      void targetStage.offsetWidth;
      targetStage.classList.add('visible');
      targetStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // 渲染目前題目
  function renderQuestion(index, animate = true) {
    const item = quizQuestions[index];
    const total = quizQuestions.length;
    const progressPercent = Math.round(((index + 1) / total) * 100);

    const updateDOM = () => {
      quizStepLabel.textContent = `QUESTION ${index + 1} / ${total}`;
      quizPercentLabel.textContent = `${progressPercent}%`;
      quizProgressFill.style.width = `${progressPercent}%`;
      quizQuestionText.textContent = item.question;

      quizOptionsContainer.innerHTML = '';
      item.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        if (userAnswers[index] === opt.key) {
          btn.classList.add('selected');
        }
        btn.innerHTML = `
          <span class="quiz-option-letter">${opt.key}.</span>
          <span>${opt.text}</span>
        `;
        btn.addEventListener('click', () => handleOptionSelect(opt.key));
        quizOptionsContainer.appendChild(btn);
      });

      prevQuestionBtn.disabled = index === 0;
    };

    if (animate) {
      quizQuestionBox.classList.add('switching');
      setTimeout(() => {
        updateDOM();
        quizQuestionBox.classList.remove('switching');
      }, 240);
    } else {
      updateDOM();
    }
  }

  // 處理選項點擊
  function handleOptionSelect(selectedKey) {
    // 覆寫該題答案，確保返回修改不會重複累計
    userAnswers[currentQuestionIndex] = selectedKey;

    // 視覺高亮回饋
    const allBtns = quizOptionsContainer.querySelectorAll('.quiz-option-btn');
    allBtns.forEach(btn => {
      const letter = btn.querySelector('.quiz-option-letter').textContent.replace('.', '').trim();
      btn.classList.toggle('selected', letter === selectedKey);
    });

    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex += 1;
        renderQuestion(currentQuestionIndex, true);
      } else {
        // 五題皆完成，計算結果並進入第四階段占卜翻牌
        computedWinner = calculateGoddessResult(userAnswers);
        prepareCardsStage(computedWinner);
        switchStage(stageCards);
      }
    }, 320);
  }

  // 第三階段：嚴格計分與同分決勝規則（不得隨機）
  function calculateGoddessResult(answers) {
    const scores = { A: 0, B: 0, C: 0 };
    answers.forEach(ans => {
      if (ans && Object.prototype.hasOwnProperty.call(scores, ans)) {
        scores[ans] += 1;
      }
    });

    const maxScore = Math.max(scores.A, scores.B, scores.C);
    const candidates = ['A', 'B', 'C'].filter(key => scores[key] === maxScore);

    if (candidates.length === 1) {
      return candidates[0];
    }

    // 若最高分相同，從最後一題 (Q5 -> Q1) 往前尋找屬於同分候選結果的答案
    for (let i = answers.length - 1; i >= 0; i--) {
      if (candidates.includes(answers[i])) {
        return answers[i];
      }
    }

    return candidates[0];
  }

  // 第四階段：準備三張背面相同的卡牌（抽牌位置不影響測驗結果）
  function prepareCardsStage(winnerKey) {
    cardFlipped = false;
    const resultData = goddessResults[winnerKey];

    cardItems.forEach(card => {
      card.classList.remove('is-flipped', 'is-dimmed');
      const frontImg = card.querySelector('.oracle-card-side.front img');
      if (frontImg) {
        frontImg.setAttribute('src', resultData.cardImg);
        frontImg.setAttribute('alt', resultData.goddessZh);
      }
    });
  }

  // 點擊任一張卡牌進行 3D 翻牌並進入第五階段結果解析
  cardItems.forEach(card => {
    card.addEventListener('click', () => {
      if (cardFlipped || !computedWinner) return;
      cardFlipped = true;

      card.classList.add('is-flipped');
      cardItems.forEach(other => {
        if (other !== card) {
          other.classList.add('is-dimmed');
        }
      });

      populateResultStage(computedWinner);

      setTimeout(() => {
        switchStage(stageResult);
      }, 1250);
    });
  });

  // 第五階段：填入對應女神與香水推薦資訊
  function populateResultStage(winnerKey) {
    const data = goddessResults[winnerKey];
    if (!data) return;

    document.getElementById('res-goddess-en').textContent = data.goddessEn;
    document.getElementById('res-goddess-zh').textContent = data.goddessZh;
    document.getElementById('res-scent-en').textContent = data.scentEn;
    document.getElementById('res-scent-zh').textContent = data.scentZh;
    document.getElementById('res-description').textContent = data.description;
    document.getElementById('res-notes').textContent = data.notes;

    const resCardImg = document.getElementById('res-card-img');
    if (resCardImg) {
      resCardImg.setAttribute('src', data.cardImg);
      resCardImg.setAttribute('alt', data.goddessZh);
    }

    const resBottleImg = document.getElementById('res-bottle-img');
    if (resBottleImg) {
      resBottleImg.setAttribute('src', data.bottleImg);
      resBottleImg.setAttribute('alt', data.scentEn);
    }

    const resProductLink = document.getElementById('res-product-link');
    if (resProductLink) {
      resProductLink.setAttribute('href', data.productLink);
      resProductLink.textContent = `探索 ${data.scentEn} 專屬香氛`;
    }
  }

  // 綁定按鈕事件
  if (startQuizBtn) {
    startQuizBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      userAnswers = new Array(quizQuestions.length).fill(null);
      computedWinner = null;
      renderQuestion(0, false);
      switchStage(stageQuiz);
    });
  }

  if (prevQuestionBtn) {
    prevQuestionBtn.addEventListener('click', () => {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex -= 1;
        renderQuestion(currentQuestionIndex, true);
      }
    });
  }

  if (restartAllBtn) {
    restartAllBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      userAnswers = new Array(quizQuestions.length).fill(null);
      computedWinner = null;
      cardFlipped = false;
      switchStage(stageIntro);
    });
  }
});
