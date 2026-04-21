import React, { useState } from 'react';
import {
  Car,
  Film,
  Gift,
  Zap,
  CheckCircle2,
  Mic,
  AlertTriangle,
  RotateCcw,
  Star,
  ClipboardCheck,
  Rocket,
  Bot,
  BookOpen,
  PenTool,
  FileText,
  BookMarked
} from 'lucide-react';
import { Lesson, VocabItem, ExerciseItem, QuizQuestion } from './types';

// --- COMPONENTS FOR CONTENT ---

const VocabTable: React.FC<{ items: VocabItem[], colorTheme: string }> = ({ items, colorTheme }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className={`${colorTheme} text-white`}>
          <tr>
            <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider">Từ vựng (Word)</th>
            <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider">Phiên âm & Loại từ</th>
            <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider">Nghĩa tiếng Việt dễ hiểu</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item, idx) => (
            <tr key={idx} className="hover:bg-gray-50 transition-colors group">
              <td className="px-6 py-4">
                <span className="font-bold text-gray-900 text-base block">{item.word}</span>
              </td>
              <td className="px-6 py-4">
                <span className="font-mono text-gray-500 text-xs bg-gray-100 px-2 py-1 rounded-md border border-gray-200">{item.ipa}</span>
              </td>
              <td className="px-6 py-4 text-gray-700">
                <div dangerouslySetInnerHTML={{ __html: item.meaning }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const GrammarBox: React.FC<{
  title: string;
  rule: React.ReactNode;
  examples: { correct: string; incorrect?: string; explain?: string }[];
  color: string
}> = ({ title, rule, examples, color }) => (
  <div className="mb-8 rounded-2xl border border-gray-200 overflow-hidden shadow-sm bg-white">
    <div className={`${color} px-6 py-4 border-b border-white/10`}>
      <h3 className="text-white font-bold text-lg flex items-center gap-2">
        <Zap className="w-5 h-5 fill-current" /> {title}
      </h3>
    </div>
    <div className="p-6">
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 font-medium text-gray-800">
        {rule}
      </div>
      <div className="space-y-4">
        {examples.map((ex, idx) => (
          <div key={idx} className="relative pl-4 border-l-4 border-l-transparent hover:border-l-indigo-500 transition-all">
            <div className="flex items-start gap-3 mb-1">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <p className="text-green-800 font-medium bg-green-50 px-2 py-1 rounded inline-block">{ex.correct}</p>
            </div>
            {ex.incorrect && (
              <div className="flex items-start gap-3 mb-1">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-red-800 line-through decoration-red-500/50 bg-red-50 px-2 py-1 rounded inline-block">{ex.incorrect}</p>
              </div>
            )}
            {ex.explain && (
              <p className="text-sm text-gray-600 ml-8 mt-1 border-t border-dashed border-gray-200 pt-1">💡 <strong>Mẹo:</strong> {ex.explain}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ExerciseCard: React.FC<{ item: ExerciseItem, idx: number }> = ({ item, idx }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="p-5 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex gap-3">
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold text-sm shrink-0">
          {idx + 1}
        </span>
        <div className="grow">
          <p className="font-medium text-gray-800 text-lg mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.question }}></p>
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-4 py-2 rounded-lg transition-colors flex items-center"
            >
              {showAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
            </button>
          </div>
          {showAnswer && (
            <div className="mt-4 bg-green-50 p-4 rounded-lg border border-green-100 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-green-800 font-bold block mb-1">Câu trả lời dễ hiểu:</span>
                <span className="text-green-900" dangerouslySetInnerHTML={{ __html: item.answer }}></span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PhoneticCard: React.FC<{ pair: string, words: string[], tip: string }> = ({ pair, words, tip }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-indigo-200 transition-colors h-full flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <span className="text-2xl font-black text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl">{pair}</span>
      <Mic className="text-gray-400 w-6 h-6" />
    </div>
    <div className="flex flex-wrap gap-2 mb-4 grow content-start">
      {words.map((w, i) => (
        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-base font-medium border border-gray-200 hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-default">
          {w}
        </span>
      ))}
    </div>
    <p className="text-gray-700 bg-yellow-50 p-3 rounded-lg border border-yellow-100 mt-auto leading-relaxed">
      <span className="font-bold text-yellow-700">Mẹo đọc:</span> {tip}
    </p>
  </div>
);

// ============================================================
// UNIT 7: TRAFFIC
// ============================================================

const unit7Grammar: ExerciseItem[] = [
  { id: 1, question: "Cấu trúc <strong>'It'</strong> chỉ khoảng cách:<br/><code>It is (about) + khoảng cách + from + địa điểm A + to + địa điểm B</code><br/><br/>Hỏi: <em>How far is it from your house to the nearest bus stop?</em>", answer: "It is about 2 kilometres from my house to the nearest bus stop." },
  { id: 2, question: "Should / Shouldn't dùng để làm gì?<br/>Ví dụ: <em>I've got a headache.</em>", answer: "<strong>Should / Shouldn't</strong> dùng để khuyên ai đó <strong>nên</strong> hay <strong>không nên</strong> làm gì.<br/>→ You <strong>should</strong> go to see the doctor." },
];

// ============================================================
// UNIT 8: FILMS – CONNECTORS
// ============================================================

const unit8Grammar: ExerciseItem[] = [
  { id: 1, question: "Phân biệt <strong>Although / Though</strong> và <strong>However</strong>:<br/>Cả hai đều chỉ sự <u>tương phản</u>, nhưng cách dùng khác nhau.", answer: "<strong>Although / Though / Even though + S + V</strong> → nối 2 mệnh đề trong MỘT câu. Ví dụ: <em>Although the weather was bad, we had a wonderful holiday.</em><br/><br/><strong>However / Nevertheless</strong> → đứng giữa HAI câu riêng biệt, theo sau bởi dấu phẩy. Ví dụ: <em>Anna is very young. However, she is very talented.</em>" },
];

// ============================================================
// UNIT 9: FESTIVALS – YES/NO QUESTIONS
// ============================================================

const unit9Grammar: ExerciseItem[] = [
  { id: 1, question: "Câu hỏi Yes/No: Đưa <strong>trợ động từ / to-be</strong> lên đầu câu.<br/>Ví dụ: <em>Do you like ice cream?</em>", answer: "<strong>Yes, I do / No, I don't.</strong><br/><br/>Hoặc: <em>Have you ever seen a ghost?</em><br/>→ <strong>Yes, I have / No, I haven't.</strong>" },
];

// ============================================================
// UNIT 10: PRESENT CONTINUOUS
// ============================================================

const unit10Grammar: ExerciseItem[] = [
  { id: 1, question: "Thì Hiện tại tiếp diễn (Present Continuous):<br/>Khẳng định: <code>S + is/am/are + V-ing</code><br/>Phủ định: <code>S + is/am/are + not + V-ing</code><br/>Nghi vấn: <code>Is/Am/Are + S + V-ing?</code>", answer: "Dấu hiệu: <strong>now, right now, at the moment, at present, this time, look!, listen!, hurry up!, keep silent!, be quiet!</strong><br/><br/>Ví dụ: <em>She is reading book at the moment.</em>" },
];

// ============================================================
// UNIT 11: FUTURE SIMPLE & POSSESSIVE PRONOUNS
// ============================================================

const unit11Grammar: ExerciseItem[] = [
  { id: 1, question: "Thì Tương lai đơn (Future Simple – Will):<br/>Khẳng định: <code>S + will + V-inf</code><br/>Phủ định: <code>S + will not (won't) + V-inf</code><br/>Nghi vấn: <code>Will + S + V-inf?</code>", answer: "Dấu hiệu: <strong>in + thời gian, tomorrow, next day/week/month/year, soon, in the future</strong><br/><br/>Ví dụ: <em>People will travel by teleporter one day.</em>" },
  { id: 2, question: "Đại từ sở hữu (Possessive Pronouns):<br/>mine, yours, ours, theirs, his, hers, its", answer: "Đại từ sở hữu = <strong>Tính từ sở hữu + Danh từ</strong>. Đứng một mình thay thế.<br/>→ <em>This is my book and that is <strong>yours</strong>.</em> (yours = your book)" },
];

// ============================================================
// PHONETICS EXERCISES (from đề cương)
// ============================================================

const phoneticsStress: ExerciseItem[] = [
  { id: 1, question: "Chọn từ có trọng âm khác:<br/>A. recycle — B. energy — C. expensive — D. computer", answer: "<strong>B. energy</strong> — nhấn âm 1 (/ˈenədʒi/). Các từ kia nhấn âm 2." },
  { id: 2, question: "Chọn từ có trọng âm khác:<br/>A. famous — B. asleep — C. report — D. machine", answer: "<strong>A. famous</strong> — nhấn âm 1. Các từ kia nhấn âm 2." },
  { id: 3, question: "Chọn từ có trọng âm khác:<br/>A. prepare — B. complete — C. perform — D. gather", answer: "<strong>D. gather</strong> — nhấn âm 1. Các từ kia nhấn âm 2." },
  { id: 4, question: "Chọn từ có trọng âm khác:<br/>A. music — B. tourist — C. parade — D. culture", answer: "<strong>C. parade</strong> — nhấn âm 2. Các từ kia nhấn âm 1." },
  { id: 5, question: "Chọn từ có trọng âm khác:<br/>A. recycle — B. dangerous — C. develop — D. position", answer: "<strong>B. dangerous</strong> — nhấn âm 1. Các từ kia nhấn âm 2." },
];

const phoneticsPronunciation: ExerciseItem[] = [
  { id: 1, question: "Chọn từ có phần gạch chân phát âm khác:<br/>A. ch<u>eer</u> — B. app<u>ear</u> — C. d<u>eer</u> — D. w<u>ear</u>", answer: "<strong>D. wear</strong> — đọc /eə/. Các từ kia đọc /ɪə/." },
  { id: 2, question: "A. pl<u>a</u>n — B. l<u>a</u>ne — C. pl<u>a</u>ne — D. l<u>a</u>te", answer: "<strong>A. plan</strong> — đọc /æ/. Các từ kia đọc /eɪ/." },
  { id: 3, question: "A. <u>a</u>head — B. br<u>ea</u>k — C. h<u>ea</u>vy — D. r<u>ea</u>dy", answer: "<strong>B. break</strong> — đọc /eɪ/. Các từ kia đọc /e/." },
  { id: 4, question: "A. m<u>a</u>chine — B. t<u>ea</u>cher — C. ch<u>i</u>cken — D. l<u>u</u>nch", answer: "<strong>A. machine</strong> — đọc /ʃ/. Các từ kia đọc /tʃ/." },
  { id: 5, question: "A. laugh<u>ed</u> — B. lik<u>ed</u> — C. wash<u>ed</u> — D. start<u>ed</u>", answer: "<strong>D. started</strong> — đọc /ɪd/. Các từ kia đọc /t/." },
];

// ============================================================
// LANGUAGE EXERCISES (Chọn đáp án đúng)
// ============================================================

const languageExercises: ExerciseItem[] = [
  { id: 1, question: "The story of the film is silly. _______, many people still enjoyed it.<br/>A. Though &nbsp; B. However &nbsp; C. But &nbsp; D. So", answer: "<strong>B. However</strong> — đứng sau dấu chấm, đầu câu mới, theo sau bởi dấu phẩy." },
  { id: 2, question: "When energy comes from the sun, we call it .......... energy.<br/>A. wind &nbsp; B. water &nbsp; C. solar &nbsp; D. hydro", answer: "<strong>C. solar</strong> — Solar energy = Năng lượng mặt trời." },
  { id: 3, question: ".............. Kelvin and Cindy join the dance competition last year?<br/>A. Do–do &nbsp; B. Does–do &nbsp; C. Is–are &nbsp; D. Did–did", answer: "<strong>D. Did–did</strong> — Có 'last year' → quá khứ đơn → dùng Did." },
  { id: 4, question: "That taxi doesn't stop ............. the traffic lights have turned red.<br/>A. because &nbsp; B. although &nbsp; C. and &nbsp; D. or", answer: "<strong>B. although</strong> — Mặc dù đèn đỏ nhưng taxi vẫn không dừng." },
  { id: 5, question: "Nowadays, renewable energies .............. on a very important role.<br/>A. took &nbsp; B. takes &nbsp; C. are taking &nbsp; D. is taking", answer: "<strong>C. are taking</strong> — 'Nowadays' có thể dùng HTTD. Chủ ngữ số nhiều → are taking." },
  { id: 6, question: ".............. Thai people celebrate SongKran Water Festival in April?<br/>A. Is &nbsp; B. Do &nbsp; C. Are &nbsp; D. Does", answer: "<strong>B. Do</strong> — Thai people (số nhiều) → Do." },
  { id: 7, question: "Last night, I didn't go to bed early ................. I was tired.<br/>A. despite &nbsp; B. in spite of &nbsp; C. although &nbsp; D. because", answer: "<strong>C. although</strong> — Mặc dù mệt nhưng không ngủ sớm. (Sau although có S+V)." },
  { id: 8, question: "We couldn't stop laugh when seeing this ..................<br/>A. horror &nbsp; B. comedy &nbsp; C. documentary &nbsp; D. fantasy", answer: "<strong>B. comedy</strong> — Cười không ngừng → phim hài (comedy)." },
];

// ============================================================
// LANGUAGE – Error Correction
// ============================================================

const errorCorrectionExercises: ExerciseItem[] = [
  { id: 1, question: "Tìm lỗi sai: <em>Did you <strong>stayed</strong> in a resort during your vacation in Thailand?</em>", answer: "<strong>stayed → stay</strong>. Sau Did + S + V nguyên mẫu." },
  { id: 2, question: "Tìm lỗi sai: <em>It's not surprising that children <strong>likes</strong> to see animation and cartoons.</em>", answer: "<strong>likes → like</strong>. Children là số nhiều → không thêm 's'." },
  { id: 3, question: "Tìm lỗi sai: <em>Will you buy a big Christmas tree and <strong>has</strong> lots of decorations?</em>", answer: "<strong>has → have</strong>. Sau will + V nguyên mẫu." },
  { id: 4, question: "Tìm lỗi sai: <em>He understood the film's plot <strong>because</strong> he couldn't read all the subtitles.</em>", answer: "<strong>because → although</strong>. Ý nghĩa trái ngược: hiểu tình tiết MẶC DÙ không đọc được phụ đề." },
  { id: 5, question: "Tìm lỗi sai: <em>Traffic lights tell road users what they must <strong>to do</strong> at an intersection.</em>", answer: "<strong>to do → do</strong>. Sau must + V nguyên mẫu (không có 'to')." },
];

// ============================================================
// READING – La Tomatina
// ============================================================

const readingExercises: ExerciseItem[] = [
  { id: 1, question: "Đọc bài 'La Tomatina':<br/><em>When and where do people hold La Tomatina?</em>", answer: "People hold La Tomatina <strong>on the last Wednesday of every August</strong> in <strong>Buñol, Spain</strong>." },
  { id: 2, question: "<em>What is on the top of the pole?</em>", answer: "A <strong>ham</strong> is on the top of the pole." },
  { id: 3, question: "<em>What signals the start and end of the festival?</em>", answer: "A <strong>jet of water</strong> from the water cannons signals the start and end." },
  { id: 4, question: "<em>How long is the fight?</em>", answer: "The fight lasts <strong>one hour</strong>." },
  { id: 5, question: "<em>What is paella?</em>", answer: "Paella is a <strong>traditional Spanish rice dish</strong>. It has rice, chicken, seafood, and herbs." },
];

// ============================================================
// READING – Traffic Signs (Fill in the blank)
// ============================================================

const readingFillExercises: ExerciseItem[] = [
  { id: 1, question: "A traffic sign is a sign put at the (1) ............ of or above roads.<br/>A. side &nbsp; B. end &nbsp; C. centre &nbsp; D. beginning", answer: "<strong>A. side</strong> — Biển báo đặt ở bên đường." },
  { id: 2, question: "Traffic signs are divided into (2) .......... basic categories.<br/>A. five &nbsp; B. four &nbsp; C. three &nbsp; D. two", answer: "<strong>C. three</strong> — 3 loại: warning, prohibition, information." },
  { id: 3, question: "Signs with red circles are mostly (3) ..........<br/>A. prohibited &nbsp; B. prohibition &nbsp; C. prohibiting &nbsp; D. prohibitive", answer: "<strong>B. prohibition</strong> — Biển cấm (danh từ dùng như tính từ)." },
  { id: 4, question: "Without signs there would be many (4) ........<br/>A. ussers &nbsp; B. accidents &nbsp; C. vehicles &nbsp; D. jams", answer: "<strong>B. accidents</strong> — Tai nạn và tranh cãi trên đường." },
  { id: 5, question: "Everyone needs to know and (5) ............ the sign.<br/>A. obey &nbsp; B. see &nbsp; C. pass &nbsp; D. cross", answer: "<strong>A. obey</strong> — Tuân thủ biển báo." },
];

// ============================================================
// WRITING EXERCISES – Rewrite
// ============================================================

const writingExercises: ExerciseItem[] = [
  { id: 1, question: "Viết lại: <em>The garden party won't take place if the weather doesn't improve.</em><br/>=> Unless ___", answer: "Unless <strong>the weather improves, the garden party won't take place.</strong>" },
  { id: 2, question: "Viết lại: <em>Why don't we discuss more about our environment project?</em><br/>=> How about ___", answer: "How about <strong>discussing more about our environment project?</strong>" },
  { id: 3, question: "Viết lại: <em>The weather was so bad, but they celebrated the festival.</em><br/>=> Though ___", answer: "Though <strong>the weather was so bad, they celebrated the festival.</strong>" },
  { id: 4, question: "Viết lại: <em>Eric Clapton plays the guitar very well.</em><br/>=> Eric Clapton is very good ___", answer: "Eric Clapton is very good <strong>at playing the guitar.</strong>" },
  { id: 5, question: "Viết lại: <em>What is the distance between Ha Noi and Ho Chi Minh City?</em><br/>=> How far ___", answer: "How far <strong>is it from Ha Noi to Ho Chi Minh City?</strong>" },
];

// ============================================================
// SPEAKING TOPICS
// ============================================================

const speakingTopics: ExerciseItem[] = [
  { id: 1, question: "<strong>TOPIC 1:</strong> Talk about the festival you know – <strong>THANKSGIVING</strong><br/><br/>Hãy nói về lễ Tạ Ơn (Thanksgiving).", answer: "Thanksgiving (also called Turkey Day) is a seasonal holiday held annually to give thanks to God for successful harvests. Traditional foods are turkey, gravy, sweet potatoes, cornbread, potatoes, and cranberry sauce. After the feast, people go for a walk, take naps, or play board games. They also volunteer to help the homeless." },
  { id: 2, question: "<strong>TOPIC 2:</strong> What should we do to save energy?", answer: "We need to save energy. We should use electricity, water and gas economically. Turn off the light when going out. Avoid wasting water. Shut the kitchen stove when stopping cooking. Use low-light bulbs. Use public transport more often." },
  { id: 3, question: "<strong>TOPIC 3:</strong> What means of transport will people travel in the future?", answer: "<strong>Solar-energy plane:</strong> has solar panels on the wings to create electricity.<br/><strong>Flying car:</strong> driverless, drives at 300 kph, has SSS (sky safety system), 4 seats.<br/><strong>Flying motorbike:</strong> uses electricity from solar energy, can fly without wings." },
];

// ============================================================
// 30 QUIZ QUESTIONS – Trắc nghiệm Cuối kỳ 2
// ============================================================

export const quizQuestions: QuizQuestion[] = [
  // --- PHONETICS: Stress (5 câu) ---
  { id: 1, question: "Choose the word whose stress pattern is DIFFERENT: recycle – energy – expensive – computer", options: ["recycle", "energy", "expensive", "computer"], correct: 1, explanation: "'energy' nhấn âm 1, các từ còn lại nhấn âm 2.", unit: 0 },
  { id: 2, question: "Choose the word whose stress pattern is DIFFERENT: famous – asleep – report – machine", options: ["famous", "asleep", "report", "machine"], correct: 0, explanation: "'famous' nhấn âm 1, các từ kia nhấn âm 2.", unit: 0 },
  { id: 3, question: "Choose the word whose stress pattern is DIFFERENT: prepare – complete – perform – gather", options: ["prepare", "complete", "perform", "gather"], correct: 3, explanation: "'gather' nhấn âm 1, các từ kia nhấn âm 2.", unit: 0 },

  // --- PHONETICS: Pronunciation (3 câu) ---
  { id: 4, question: "Choose the word with the underlined part pronounced differently: cheer – appear – deer – wear", options: ["cheer", "appear", "deer", "wear"], correct: 3, explanation: "'wear' đọc /eə/, các từ kia đọc /ɪə/.", unit: 0 },
  { id: 5, question: "Choose the word with the underlined part pronounced differently: laughed – liked – washed – started", options: ["laughed", "liked", "washed", "started"], correct: 3, explanation: "'started' đọc /ɪd/ (vì tận cùng t/d), các từ kia đọc /t/.", unit: 0 },

  // --- GRAMMAR & LANGUAGE (15 câu) ---
  { id: 6, question: "The story of the film is silly. _______, many people still enjoyed it.", options: ["Though", "However", "But", "So"], correct: 1, explanation: "However đứng đầu câu mới (sau dấu chấm), thể hiện ý tương phản.", unit: 8 },
  { id: 7, question: "When energy comes from the sun, we call it .......... energy.", options: ["wind", "water", "solar", "hydro"], correct: 2, explanation: "Solar energy = Năng lượng mặt trời.", unit: 10 },
  { id: 8, question: ".............. Kelvin and Cindy join the dance competition last year? – Yes, they ............", options: ["Do – do", "Does – do", "Is – are", "Did – did"], correct: 3, explanation: "Có 'last year' → quá khứ đơn → dùng Did.", unit: 9 },
  { id: 9, question: "That taxi doesn't stop ............. the traffic lights have turned red.", options: ["because", "although", "and", "or"], correct: 1, explanation: "Mặc dù (although) đèn đỏ nhưng taxi vẫn không dừng → ý tương phản.", unit: 8 },
  { id: 10, question: "Nowadays, renewable energies .............. on a very important role in the heating market.", options: ["took", "takes", "are taking", "is taking"], correct: 2, explanation: "'Nowadays' dùng HTTD. Chủ ngữ số nhiều (energies) → are taking.", unit: 10 },
  { id: 11, question: ".............. Thai people celebrate SongKran Water Festival in April?", options: ["Is", "Do", "Are", "Does"], correct: 1, explanation: "Thai people (số nhiều) + thì hiện tại đơn → Do.", unit: 9 },
  { id: 12, question: "Last night, I didn't go to bed early ................. I was tired.", options: ["despite", "in spite of", "although", "because"], correct: 2, explanation: "Mặc dù (although) mệt nhưng không ngủ sớm. Sau although + S + V.", unit: 8 },
  { id: 13, question: "We couldn't stop laughing when seeing this ..................", options: ["horror", "comedy", "documentary", "fantasy"], correct: 1, explanation: "Cười không ngừng → phim hài (comedy).", unit: 8 },
  { id: 14, question: ".......... hundreds of films are made every year, there are few good ones.", options: ["Although", "However", "Because of", "Because"], correct: 0, explanation: "Although nối 2 mệnh đề tương phản trong cùng 1 câu.", unit: 8 },
  { id: 15, question: "We .......... the use of nuclear energy nowadays.", options: ["is reducing", "reduce", "are reducing", "reduced"], correct: 2, explanation: "'nowadays' → HTTD. We + are reducing.", unit: 10 },
  { id: 16, question: "If everyone __________ fossil fuels, they will quickly run out.", options: ["protects", "wastes", "consumes", "saves"], correct: 2, explanation: "Nếu mọi người tiêu thụ (consumes) nhiên liệu hóa thạch, chúng sẽ cạn kiệt.", unit: 10 },
  { id: 17, question: "_________ is it from your house to the city centre?", options: ["How many", "How far", "How often", "How much"], correct: 1, explanation: "Hỏi khoảng cách dùng 'How far'.", unit: 7 },
  { id: 18, question: "It is about 300 metres ________ my house to the bus stop.", options: ["to", "in", "from", "at"], correct: 2, explanation: "Cấu trúc: It is + khoảng cách + FROM ... TO ...", unit: 7 },
  { id: 19, question: "We __________ go swimming right after eating.", options: ["shouldn't", "can", "should", "will"], correct: 0, explanation: "Không nên (shouldn't) bơi ngay sau khi ăn → lời khuyên.", unit: 7 },
  { id: 20, question: "Does your dad __________ his motorbike carefully?", options: ["drive", "ride", "play", "go"], correct: 1, explanation: "Ride a motorbike = đi xe máy.", unit: 7 },

  // --- ERROR CORRECTION (3 câu) ---
  { id: 21, question: "Find the error: 'Did you STAYED in a resort during your vacation?'", options: ["stayed → stay", "stayed → staying", "stayed → stays", "No error"], correct: 0, explanation: "Sau Did + S + V nguyên mẫu → stayed → stay.", unit: 9 },
  { id: 22, question: "Find the error: 'Will you buy a big Christmas tree and HAS lots of decorations?'", options: ["has → having", "has → have", "has → had", "No error"], correct: 1, explanation: "Sau will + V nguyên mẫu → has → have.", unit: 11 },
  { id: 23, question: "Find the error: 'Traffic lights tell road users what they must TO DO at an intersection.'", options: ["to do → doing", "to do → do", "to do → did", "No error"], correct: 1, explanation: "Sau must + V nguyên mẫu (không có 'to') → to do → do.", unit: 7 },

  // --- READING: Traffic Signs (3 câu) ---
  { id: 24, question: "[Reading] A traffic sign is put at the ______ of or above roads.", options: ["side", "end", "centre", "beginning"], correct: 0, explanation: "Biển báo giao thông được đặt ở BÊN ĐƯỜNG (side).", unit: 7 },
  { id: 25, question: "[Reading] Traffic signs are divided into ______ basic categories.", options: ["five", "four", "three", "two"], correct: 2, explanation: "3 loại: warning (cảnh báo), prohibition (cấm), information (thông tin).", unit: 7 },
  { id: 26, question: "[Reading] Everyone needs to know the meaning of each sign and ______ the sign.", options: ["obey", "see", "pass", "cross"], correct: 0, explanation: "Tuân thủ (obey) biển báo giao thông.", unit: 7 },

  // --- WRITING: Rewrite (4 câu) ---
  { id: 27, question: "[Writing] Rewrite: 'The weather was so bad, but they celebrated the festival.' → Though ___", options: ["Though the weather was so bad, they celebrated the festival.", "Though they celebrated the festival, the weather was bad.", "Though the festival was bad, they celebrated.", "Though they were bad, the weather celebrated."], correct: 0, explanation: "Though = Mặc dù. Giữ nguyên mệnh đề chỉ nguyên nhân tương phản đi sau Though.", unit: 8 },
  { id: 28, question: "[Writing] Rewrite: 'What is the distance between Ha Noi and Ho Chi Minh City?' → How far ___", options: ["How far is Ha Noi to Ho Chi Minh City?", "How far is it from Ha Noi to Ho Chi Minh City?", "How far from Ha Noi to Ho Chi Minh City?", "How far Ha Noi and Ho Chi Minh City?"], correct: 1, explanation: "Cấu trúc: How far is it from + nơi A + to + nơi B?", unit: 7 },
  { id: 29, question: "[Writing] Rewrite: 'Eric Clapton plays the guitar very well.' → Eric Clapton is very good ___", options: ["at playing the guitar.", "to play the guitar.", "in playing the guitar.", "for playing the guitar."], correct: 0, explanation: "Be good at + V-ing = Giỏi về việc gì.", unit: 0 },
  { id: 30, question: "[Writing] Rewrite: 'It's good to learn some transportation phrases in English.' → You should ___", options: ["You should learn some transportation phrases in English.", "You should learning some transportation phrases.", "You should to learn some transportation phrases.", "You should learned some transportation phrases."], correct: 0, explanation: "Should + V nguyên mẫu. Đưa ra lời khuyên: Bạn nên học.", unit: 7 },
];

// --- LESSONS ---

export const lessons: Lesson[] = [
  // UNIT 7 – Grammar
  {
    id: 0, title: "Unit 7: It chỉ khoảng cách & Should", unit: 7, icon: Car,
    color: "from-blue-600 to-cyan-500",
    content: (
      <div>
        <div className="bg-blue-50 p-6 rounded-2xl mb-8 border border-blue-100">
          <h2 className="text-2xl font-bold text-blue-800 mb-2">Unit 7: Traffic</h2>
          <p className="text-blue-700">It indicating distance & Should / Shouldn't</p>
        </div>
        <GrammarBox
          title="1. IT chỉ khoảng cách"
          color="bg-cyan-600"
          rule={<div><p className="text-lg mb-2">Cấu trúc: <strong>It is (about) + khoảng cách + from + địa điểm A + to + địa điểm B.</strong></p><p className="text-base text-gray-600">Trả lời cho: <em>How far is it from...?</em> hoặc <em>What is the distance from...?</em></p></div>}
          examples={[
            { correct: "It is about 2 kilometres from my house to the nearest bus stop.", explain: "Dùng 'It is' đứng đầu, 'from...to...' chỉ 2 địa điểm." },
          ]}
        />
        <GrammarBox
          title="2. SHOULD / SHOULDN'T (Nên / Không nên)"
          color="bg-teal-600"
          rule={<p className="text-lg">Dùng để khuyên ai đó nên hay không nên làm gì. Theo sau bởi <strong>V nguyên mẫu</strong>.</p>}
          examples={[
            { correct: "You should go to see the doctor.", explain: "Khuyên nên đi bác sĩ." },
            { correct: "You shouldn't ride your bike too fast.", explain: "Khuyên không nên đạp xe nhanh." },
          ]}
        />
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-cyan-600" /> Bài tập áp dụng</h3>
          {unit7Grammar.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // UNIT 8 – Connectors
  {
    id: 1, title: "Unit 8: Although / Though / However", unit: 8, icon: Film,
    color: "from-rose-500 to-pink-500",
    content: (
      <div>
        <div className="bg-rose-50 p-6 rounded-2xl mb-8 border border-rose-100">
          <h2 className="text-2xl font-bold text-rose-800 mb-2">Unit 8: Films – Connectors</h2>
          <p className="text-rose-700">Từ nối tương phản: Although / Though / However / Nevertheless</p>
        </div>
        <GrammarBox
          title="ALTHOUGH / THOUGH / EVEN THOUGH"
          color="bg-rose-600"
          rule={<div><p className="text-lg mb-2">Nối 2 mệnh đề <strong>tương phản</strong> trong CÙNG MỘT câu.</p><p className="text-base"><code>Although / Though / Even though + S + V, S + V</code></p></div>}
          examples={[
            { correct: "Although the weather was bad, we had a wonderful holiday.", explain: "Mặc dù thời tiết xấu, chúng tôi vẫn có kì nghỉ tuyệt vời." },
            { correct: "Even though I don't like her, I try my best to help her.", explain: "Dù không thích cô ấy, tôi vẫn cố giúp." },
          ]}
        />
        <GrammarBox
          title="HOWEVER / NEVERTHELESS"
          color="bg-pink-600"
          rule={<div><p className="text-lg mb-2">Nối giữa HAI CÂU riêng biệt. Sau chúng thường có dấu phẩy.</p><p className="text-base"><code>S + V. However, S + V.</code></p></div>}
          examples={[
            { correct: "Anna is very young. However, she is very talented.", explain: "2 câu riêng biệt, However nằm đầu câu 2." },
            { correct: "It rains very hard. Nevertheless, my children go to school on time.", explain: "Nevertheless = Tuy nhiên." },
          ]}
        />
        <div className="space-y-4 mt-8">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-pink-600" /> Vận dụng nhanh</h3>
          {unit8Grammar.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // UNIT 9 – Yes/No Questions
  {
    id: 2, title: "Unit 9: Câu hỏi Yes/No", unit: 9, icon: Gift,
    color: "from-amber-500 to-orange-500",
    content: (
      <div>
        <div className="bg-amber-50 p-6 rounded-2xl mb-8 border border-amber-100">
          <h2 className="text-2xl font-bold text-amber-800 mb-2">Unit 9: Festivals – Yes/No Questions</h2>
          <p className="text-amber-700">Cách đặt câu hỏi có/không (Yes/No)</p>
        </div>
        <GrammarBox
          title="YES / NO QUESTIONS"
          color="bg-orange-600"
          rule={<div><p className="text-lg mb-2">Đưa <strong>trợ động từ (Do/Does/Did)</strong> hoặc <strong>to-be (Am/Is/Are)</strong> lên đầu câu.</p><p className="text-base">Câu trả lời: <strong>Yes, S + trợ ĐT</strong> hoặc <strong>No, S + trợ ĐT + not</strong></p></div>}
          examples={[
            { correct: "Do you like ice cream? – Yes, I do / No, I don't.", explain: "Dùng Do cho chủ ngữ I/You/We/They." },
            { correct: "Have you ever seen a ghost? – Yes, I have / No, I haven't.", explain: "Dùng Have với hiện tại hoàn thành." },
          ]}
        />
        <div className="space-y-4 mt-8">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-orange-600" /> Luyện tập</h3>
          {unit9Grammar.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // UNIT 10 – Present Continuous
  {
    id: 3, title: "Unit 10: Thì Hiện tại tiếp diễn", unit: 10, icon: Zap,
    color: "from-green-600 to-emerald-500",
    content: (
      <div>
        <div className="bg-green-50 p-6 rounded-2xl mb-8 border border-green-100">
          <h2 className="text-2xl font-bold text-green-800 mb-2">Unit 10: Sources of Energy</h2>
          <p className="text-green-700">Present Continuous – Thì Hiện tại tiếp diễn</p>
        </div>
        <GrammarBox
          title="PRESENT CONTINUOUS"
          color="bg-emerald-600"
          rule={<div>
            <p className="text-lg mb-2">✅ <strong>Khẳng định:</strong> S + <strong>am/is/are + V-ing</strong></p>
            <p className="text-lg mb-2">✅ <strong>Phủ định:</strong> S + am/is/are + <strong>not</strong> + V-ing</p>
            <p className="text-lg mb-2">✅ <strong>Nghi vấn:</strong> Am/Is/Are + S + V-ing?</p>
            <p className="text-lg">✅ <strong>Trả lời ngắn:</strong> Yes, S + am/is/are. / No, S + am/is/are + not.</p>
          </div>}
          examples={[
            { correct: "She is reading a book at the moment.", explain: "'at the moment' = ngay lúc này." },
            { correct: "Is she reading a book at the moment?", explain: "Đưa Is lên đầu thành câu hỏi." },
            { correct: "I am going to the cinema. (Saturday evening)", explain: "Kế hoạch đã sắp xếp trước." },
          ]}
        />
        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 mb-6">
          <h4 className="font-bold text-emerald-800 mb-3">🔍 Dấu hiệu nhận biết:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <span className="bg-white px-3 py-2 rounded-lg border">now, right now</span>
            <span className="bg-white px-3 py-2 rounded-lg border">at the moment</span>
            <span className="bg-white px-3 py-2 rounded-lg border">at present</span>
            <span className="bg-white px-3 py-2 rounded-lg border">this time</span>
            <span className="bg-white px-3 py-2 rounded-lg border">listen!, look!</span>
            <span className="bg-white px-3 py-2 rounded-lg border">hurry up!, be quiet!</span>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-emerald-600" /> Bài tập</h3>
          {unit10Grammar.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // UNIT 11 – Future Simple & Possessive Pronouns
  {
    id: 4, title: "Unit 11: Will & Đại từ sở hữu", unit: 11, icon: Rocket,
    color: "from-sky-500 to-blue-500",
    content: (
      <div>
        <div className="bg-sky-50 p-6 rounded-2xl mb-8 border border-sky-100">
          <h2 className="text-2xl font-bold text-sky-800 mb-2">Unit 11: Travelling in the Future</h2>
          <p className="text-sky-700">Future Simple (Will) & Possessive Pronouns</p>
        </div>
        <GrammarBox
          title="1. THÌ TƯƠNG LAI ĐƠN (WILL)"
          color="bg-blue-600"
          rule={<div>
            <p className="text-lg mb-2">✅ <strong>Khẳng định:</strong> S + <strong>will</strong> + V nguyên mẫu</p>
            <p className="text-lg mb-2">✅ <strong>Phủ định:</strong> S + <strong>won't</strong> + V</p>
            <p className="text-lg">✅ <strong>Câu hỏi:</strong> <strong>Will</strong> + S + V?</p>
          </div>}
          examples={[
            { correct: "We will visit you next Sunday.", explain: "'next Sunday' = dấu hiệu tương lai." },
            { correct: "People will travel by teleporter one day.", explain: "Dự đoán tương lai." },
          ]}
        />
        <div className="bg-sky-50 p-5 rounded-xl border border-sky-200 mb-6">
          <h4 className="font-bold text-sky-800 mb-3">🔍 Dấu hiệu nhận biết:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <span className="bg-white px-3 py-2 rounded-lg border">in + thời gian</span>
            <span className="bg-white px-3 py-2 rounded-lg border">tomorrow</span>
            <span className="bg-white px-3 py-2 rounded-lg border">next day/week/month/year</span>
            <span className="bg-white px-3 py-2 rounded-lg border">soon</span>
            <span className="bg-white px-3 py-2 rounded-lg border">in the future</span>
            <span className="bg-white px-3 py-2 rounded-lg border">in the near future</span>
          </div>
        </div>
        <GrammarBox
          title="2. ĐẠI TỪ SỞ HỮU (Possessive Pronouns)"
          color="bg-indigo-600"
          rule={<div>
            <p className="text-lg mb-2">mine, yours, his, hers, ours, theirs, its</p>
            <p className="text-lg">= <strong>Tính từ sở hữu + Danh từ</strong>. Đứng một mình thay thế.</p>
          </div>}
          examples={[
            { correct: "I gave money to my friends and to yours. (yours = your friends)", explain: "Tránh lặp từ 'friends'." },
            { correct: "This is my book and that is yours. (yours = your book)", explain: "yours thay thế cho your book." },
          ]}
        />
        <div className="space-y-4 mt-8">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-blue-600" /> Luyện tập</h3>
          {unit11Grammar.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // PHONETICS
  {
    id: 5, title: "Phonetics: Trọng âm & Phát âm", unit: 0, icon: Mic,
    color: "from-violet-500 to-purple-600",
    content: (
      <div>
        <div className="bg-violet-50 p-6 rounded-2xl mb-8 border border-violet-100">
          <h2 className="text-2xl font-bold text-violet-800 mb-2">🎯 Phonetics</h2>
          <p className="text-violet-700">Bài tập Trọng âm (Stress) và Phát âm (Pronunciation) từ đề cương</p>
        </div>
        <h3 className="font-bold text-gray-800 text-lg mb-4">📌 Phần 1: Trọng âm</h3>
        <div className="space-y-4 mb-8">
          {phoneticsStress.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
        <h3 className="font-bold text-gray-800 text-lg mb-4">📌 Phần 2: Phát âm</h3>
        <div className="space-y-4">
          {phoneticsPronunciation.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // LANGUAGE – Choose best option
  {
    id: 6, title: "Language: Chọn đáp án đúng", unit: 0, icon: PenTool,
    color: "from-indigo-500 to-blue-600",
    content: (
      <div>
        <div className="bg-indigo-50 p-6 rounded-2xl mb-8 border border-indigo-100">
          <h2 className="text-2xl font-bold text-indigo-800 mb-2">📝 Language</h2>
          <p className="text-indigo-700">Choose the best option – 15 câu từ đề cương chính thức</p>
        </div>
        <div className="space-y-4">
          {languageExercises.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // ERROR CORRECTION
  {
    id: 7, title: "Language: Tìm lỗi sai", unit: 0, icon: AlertTriangle,
    color: "from-red-500 to-rose-600",
    content: (
      <div>
        <div className="bg-red-50 p-6 rounded-2xl mb-8 border border-red-100">
          <h2 className="text-2xl font-bold text-red-800 mb-2">🔍 Tìm lỗi sai</h2>
          <p className="text-red-700">Chọn phần gạch chân cần sửa</p>
        </div>
        <div className="space-y-4">
          {errorCorrectionExercises.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // READING – La Tomatina
  {
    id: 8, title: "Reading: La Tomatina", unit: 0, icon: BookOpen,
    color: "from-amber-500 to-yellow-500",
    content: (
      <div>
        <div className="bg-amber-50 p-6 rounded-2xl mb-8 border border-amber-100">
          <h2 className="text-2xl font-bold text-amber-800 mb-2">📖 Reading: La Tomatina</h2>
          <p className="text-amber-700">Đọc hiểu về lễ hội La Tomatina ở Tây Ban Nha</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8 text-gray-800 leading-relaxed">
          <h4 className="font-bold text-lg mb-3">General information about La Tomatina</h4>
          <p className="mb-4">La Tomatina is an unusual festival. It's a fun fight with tomatoes. People hold it in Buñol, Spain on the last Wednesday of every August.</p>
          <h4 className="font-bold text-lg mb-3">Activities at the festival</h4>
          <p className="mb-4">In the town square, there is a high pole with a ham on top of it. People climb the pole and get the ham. At 11 a.m., a jet of water shoots from the water cannons, and people start throwing tomatoes. After one hour, there is another jet of water, and people stop throwing.</p>
          <h4 className="font-bold text-lg mb-3">Food after the festival</h4>
          <p>After the fight, many people go to restaurants to try paella. It is a traditional Spanish rice dish with rice, chicken, seafood, and herbs.</p>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-amber-600" /> Trả lời câu hỏi</h3>
          {readingExercises.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // READING – Traffic Signs
  {
    id: 9, title: "Reading: Traffic Signs", unit: 0, icon: FileText,
    color: "from-teal-500 to-cyan-500",
    content: (
      <div>
        <div className="bg-teal-50 p-6 rounded-2xl mb-8 border border-teal-100">
          <h2 className="text-2xl font-bold text-teal-800 mb-2">📖 Reading: Traffic Signs</h2>
          <p className="text-teal-700">Đọc đoạn văn và chọn đáp án đúng</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8 text-gray-800 leading-relaxed">
          <p className="mb-4">A traffic sign is a sign put at the side of or above roads to give instruction or provide information to road users. A traffic sign gives information by means of a symbol, or in only 1 or 2 words.</p>
          <p className="mb-4">Traffic signs are divided into three basic categories: warning, prohibition, and information signs. A sign within a red triangle will warn you of something. Signs with red circles are mostly prohibition. Signs in blue are usually to give directions.</p>
          <p>Signs are very useful. Without signs and traffic lights there would be many accidents and arguments on the road. Everyone needs to know the meaning of each specific sign and obey the sign.</p>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-teal-600" /> Điền vào chỗ trống</h3>
          {readingFillExercises.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // WRITING
  {
    id: 10, title: "Writing: Viết lại câu", unit: 0, icon: PenTool,
    color: "from-fuchsia-500 to-pink-500",
    content: (
      <div>
        <div className="bg-fuchsia-50 p-6 rounded-2xl mb-8 border border-fuchsia-200">
          <h2 className="text-2xl font-bold text-fuchsia-800 mb-2">✍️ Writing</h2>
          <p className="text-fuchsia-600">Complete the second sentence so that it means the same as the first one.</p>
        </div>
        <div className="space-y-4">
          {writingExercises.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },

  // SPEAKING
  {
    id: 11, title: "Speaking: 3 chủ đề nói", unit: 0, icon: BookMarked,
    color: "from-emerald-500 to-green-500",
    content: (
      <div>
        <div className="bg-emerald-50 p-6 rounded-2xl mb-8 border border-emerald-100">
          <h2 className="text-2xl font-bold text-emerald-800 mb-2">🗣️ Speaking Topics</h2>
          <p className="text-emerald-700">3 chủ đề nói: Festivals, Save Energy, Future Transport</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6 text-gray-800">
          <h4 className="font-bold text-lg mb-2">📝 Part I – Introduce about yourself</h4>
          <p className="italic text-gray-600 leading-relaxed">Good morning / afternoon, my dear teachers. My name is ............. I am ............. years old and I am a student in class ............. in NVB Secondary School. I am very sociable, humorous and helpful. My topic is number ..., talk about ............. Now I would like to start my topic.</p>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4"><ClipboardCheck className="text-emerald-600" /> Part II – 3 Chủ đề</h3>
          {speakingTopics.map((ex, idx) => <ExerciseCard key={ex.id} item={ex} idx={idx} />)}
        </div>
      </div>
    )
  },
];
