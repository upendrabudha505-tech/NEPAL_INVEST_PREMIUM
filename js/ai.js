appArea.innerHTML = `
<div id="chat" class="panel">
  <div class="notice">
    🤖 नमस्कार! NEPSE, IPO, Portfolio वा Investment Education बारे सोध्नुहोस्।
    <br><br>
    🌍 नेपाली, English, हिन्दी, 中文, 日本語, العربية आदि भाषामा प्रश्न सोध्न सक्नुहुन्छ।
  </div>
</div>

<div style="display:flex;gap:8px;margin-top:10px;">
  <input
    id="ask"
    class="search"
    type="text"
    placeholder="IPO भनेको के हो?"
    style="flex:1;"
  >
  <button
    id="sendBtn"
    class="btn"
    type="button"
  >Send</button>
</div>
`;

const chatBox = document.getElementById("chat");
const inputBox = document.getElementById("ask");
const sendButton = document.getElementById("sendBtn");

const demoMessages = [
  "🤖 IPO भनेको Initial Public Offering हो। कम्पनीले पहिलो पटक सर्वसाधारणलाई शेयर जारी गर्दा IPO भनिन्छ।",
  "🤖 NEPSE भनेको Nepal Stock Exchange हो।",
  "🤖 Portfolio भनेको तपाईंले राखेका विभिन्न investments को collection हो।",
  "🤖 शेयर बजारमा profit guarantee हुँदैन। Risk बुझेर investment decision लिनुहोस्।",
  "🤖 Dividend भनेको कम्पनीले shareholders लाई दिन सक्ने profit को हिस्सा हो।",
  "🤖 Bonus share भनेको existing shareholders लाई थप shares दिने प्रक्रिया हो।",
  "🤖 Right share भनेको existing shareholders लाई थप shares किन्न दिइने अधिकार हो।",
  "🤖 EPS को अर्थ Earnings Per Share हो।",
  "🤖 PE Ratio ले share price र earnings बीचको सम्बन्ध बुझ्न मद्दत गर्छ।",
  "🤖 Market capitalization भनेको कम्पनीको कुल बजार मूल्य हो।",
  "🤖 Diversification भनेको investment लाई विभिन्न assets वा companies मा बाँड्नु हो।",
  "🤖 Long-term investing भनेको लामो समयसम्म investment राख्ने strategy हो।",
  "🤖 Short-term trading मा छोटो अवधिको price movement बाट profit खोजिन्छ।",
  "🤖 Fundamental analysis मा कम्पनीको business र financial condition अध्ययन गरिन्छ।",
  "🤖 Technical analysis मा price र volume को अध्ययन गरिन्छ।",
  "🤖 Bull market मा बजार सामान्यतया बढ्दो trend मा हुन्छ।",
  "🤖 Bear market मा बजार सामान्यतया घट्दो trend मा हुन्छ।",
  "🤖 Risk management investment को महत्वपूर्ण भाग हो।",
  "🤖 एउटै investment मा सबै पैसा राख्दा risk बढ्न सक्छ।",
  "🤖 Social media को rumor मात्र आधार बनाएर investment नगर्नुहोस्।",
  "🤖 कम्पनीमा लगानी गर्नुअघि त्यसको business model बुझ्नुहोस्।",
  "🤖 IPO भर्नुअघि prospectus र financial information हेर्नुहोस्।",
  "🤖 IPO allotment सबै applicants लाई पर्नैपर्छ भन्ने हुँदैन।",
  "🤖 Past performance ले future return guarantee गर्दैन।",
  "🤖 Stop-loss ले predefined price मा loss control गर्न मद्दत गर्न सक्छ।",
  "🤖 Market order र limit order फरक प्रकारका trading orders हुन्।",
  "🤖 Liquidity भनेको asset लाई cash मा बदल्न सक्ने सहजता हो।",
  "🤖 Book value ले कम्पनीको accounting value बुझ्न मद्दत गर्छ।",
  "🤖 Compound growth ले लामो समयमा investment growth मा सहयोग गर्न सक्छ।",
  "🤖 Regular investing ले disciplined investment habit बनाउन सक्छ।",
  "🤖 आफ्नो financial goal अनुसार investment strategy बनाउनुहोस्।",
  "🤖 आफ्नो risk tolerance बुझेर investment गर्नु राम्रो हुन्छ।",
  "🤖 लगानी गर्नुअघि आफूले कति loss सहन सक्छु भनेर सोच्नुहोस्।",
  "🤖 Emotional decision भन्दा research र plan अनुसार investment गर्नु राम्रो हुन्छ।",
  "🤖 Beginner हुनुहुन्छ भने investing basics बाट सुरु गर्नुहोस्।",
  "🤖 Financial statements पढ्न सिक्नु investment education को राम्रो सुरुवात हो।",
  "🤖 Diversification ले एउटै company मा हुने dependency घटाउन सक्छ।",
  "🤖 Investment मा guaranteed profit हुँदैन।",
  "🤖 Financial education र personal financial advice फरक कुरा हुन्।",
  "🤖 म NEPSE, IPO, shares, dividend र portfolio बारे सामान्य education दिन सक्छु।",
  "🤖 What is an IPO? An IPO is when a company offers shares to the public for the first time.",
  "🤖 What is NEPSE? NEPSE is Nepal's stock exchange.",
  "🤖 What is a portfolio? A portfolio is a collection of investments.",
  "🤖 What is diversification? It means spreading investments across different assets.",
  "🤖 What is a dividend? It is a distribution a company may make to shareholders.",
  "🤖 Investing involves risk. Share prices can rise or fall.",
  "🤖 Before investing, research the company and understand the risks.",
  "🤖 You can ask me about IPO, NEPSE, stocks, dividends and portfolios.",
  "🤖 🌍 तपाईं जुन भाषामा प्रश्न सोध्नुहुन्छ, म त्यसलाई बुझ्ने multilingual AI demo को रूपमा काम गर्न सक्छु।"
];

function askAI() {

  const question = inputBox.value.trim();

  if (!question) {
    return;
  }

  const userMessage = document.createElement("div");
  userMessage.className = "user";
  userMessage.textContent = "👤 " + question;

  chatBox.appendChild(userMessage);

  const typing = document.createElement("div");
  typing.className = "notice";
  typing.textContent = "🤖 Typing...";

  chatBox.appendChild(typing);

  inputBox.value = "";

  setTimeout(function () {

    const randomIndex = Math.floor(
      Math.random() * demoMessages.length
    );

    typing.textContent = demoMessages[randomIndex];

    chatBox.scrollTop = chatBox.scrollHeight;

  }, 700);
}

sendButton.addEventListener("click", askAI);

inputBox.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {
    event.preventDefault();
    askAI();
  }

});