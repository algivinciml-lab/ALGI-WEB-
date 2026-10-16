import "./Tulisan.css";
import { Link } from "react-router-dom";
import { FaInstagram, FaDiscord, FaWhatsapp, FaArrowLeft } from "react-icons/fa";

const posts = [
  {
    id: 1,
    title: "BIBIT YANG HARUS DI JAGA",
    date: "6 Agustus 2026",
    content: [
      "Kemajuan sebuah bangsa ditentukan oleh kualitas SDM-nya. Cara berpikir adalah faktor besar dalam pembentukan nasib di masa mendatang. Ketika hari ini seseorang memiliki pola pikir bahwa Albert Einstein adalah seseorang yang keren karena mampu menjelaskan hukum alam semesta dengan teori relativitasnya dan merumuskan ikatan energi dan massa melalui rumusnya E=mc², maka di masa yang akan datang ia akan menemukan sebuah teori baru untuk menjelaskan hukum alam semesta.",
      "Sebaliknya, jika seseorang menganggap Firaun adalah seseorang yang keren karena mampu menciptakan kekuasaan yang besar walaupun harus berdusta, membunuh, dan menyebar kerusakan moral, maka di masa yang akan datang ia akan melakukan hal-hal yang merusak, kekerasan, dan berdusta.",
      "Di sinilah masalah terbesar negeri tercinta kita, Indonesia, di mana tidak sedikit remajanya menganggap kakak kelas yang melakukan bullying, kekerasan, bahkan tawuran dianggap keren. Maka pada saat itu, cara berpikir dan motivasinya akan berubah dari hal yang seharusnya menjadi pola pikir yang keliru dan ini lah awal kehancuran negeri ini. Ia akan menganggap atau berpikir bahwa hal-hal irasional seperti kekerasan, tawuran, dan membolos adalah suatu hal yang biasa di lakukan oleh pelajar seusianya.",
      "Coba bayangkan situasinya seperti ini: seorang siswa kelas 1 melihat kakak-kakak kelasnya mendapat penghargaan karena mampu membuat sebuah drone pemadam kebakaran, dengan sistem sensor panas yang akan mendeteksi panas, lalu otomatis air di lambung drone disemprotkan ke arah api. Drone ini mampu menjangkau titik-titik yang tidak terjangkau oleh truk pemadam kebakaran, makanya ini adalah suatu solusi yang ditemukan oleh siswa kelas 3. Siswa kelas 1 itu termotivasi karena kakak kelasnya tersebut adalah objek terjangkau di lingkungannya yang mampu ia jadikan contoh pada kategori hal keren.",
      "Ada lagi situasinya seperti ini: seorang anak berusia 10 tahun sedang berkendara berdua bersama ayahnya. Di suatu persimpangan ada lampu merah, dan ayahnya berhenti untuk mematuhi aturan lalu lintas. Namun, ada pengendara lain yang hendak menerobos lampu merah, dan ayahnya pun langsung menegur dan menghentikan tindakan tersebut. Tidak disangka, masyarakat lain ikut memuji tindakan yang dilakukan ayahnya. Dampaknya, sang anak pun bisa menilai bahwa tindakan ayahnya tadi adalah suatu hal yang keren dan harus dicontoh.",
      "Semua ini terlihat simpel dan mudah dipraktikkan, tapi mengapa masih banyak masyarakat Indonesia yang terus mempertontonkan dan mendidik bibit-bibit bangsa dengan cara yang keliru, baik disengaja maupun tidak disengaja. Saya kira ini merupakan tanggung jawab bersama dalam menjaga lingkungan dan cara mendidik generasi bangsa agar tetap pada proporsinya.",
      "Objek-Motivasi-Cara Berpikir-Nasib. Tentunya tidak heran bahwa angka pengangguran di Indonesia setiap tahun terus bertambah, bahkan angka kriminalitas terus melonjak. Ini disebabkan kurangnya motivasi yang benar di lingkungan akademis maupun di rumah. Peran guru serta orang tua sangat diperlukan di masa pertumbuhan anak. Orang dewasa harus memberi motivasi atau menanamkan pola pikir pada anak kepada hal-hal yang benar, dan mengajarkan bahwa sesuatu yang keren bagi manusia adalah mengasihi, berprestasi, bermoral, dan bernalar.",
      "Melalui tindakan-tindakan kecil yang mencerminkan rasionalisme manusia kepada anak, akan tertanam pola pikir bahwa beginilah hakikat sebenarnya manusia hidup.",
    ],
  },
  {
    id: 2,
    title: "DEMOKRASI HANYA SEBUAH MIMPI",
    date: "17 Agustus 2026",
    content: [
      "Sebuah sistem yang berbasis pada suara mayoritas atau suara masyarakat, di mana suara terbanyak yang menentukan hasil. Sistem ini indah, namun memiliki satu syarat besar, yaitu kesiapan dari para penggunanya.",
      "Demokrasi hanya menjadi sebuah sistem impian. Di dunia yang serba kacau ini, tidak mungkin demokrasi dapat berjalan seratus persen sesuai keinginan. Menurut Plato, kebebasan yang berlebihan dalam demokrasi pada akhirnya akan membawa kekacauan. Di tengah kekacauan tersebut, rakyat akan mencari sosok 'penyelamat' yang kuat dan tegas. Sosok ini biasanya memanfaatkan kepopulerannya untuk merebut kekuasaan mutlak, yang pada akhirnya mengubah sistem demokrasi menjadi tirani.",
      "Menurut pandangan saya, demokrasi akan berjalan lancar apabila suatu wilayah telah memenuhi dua syarat ini: intelektualitas mayoritas dan finansial mayoritas. Sebab, mayoritas adalah kekuatan terbesar bagi sistem ini. Lalu, bagaimana jika kedua syarat tersebut belum terpenuhi? Menurut saya, demokrasi hanya akan menjadi alat bagi para demagog untuk mencapai kursi kekuasaan. Mudah bagi mereka untuk memanipulasi kepercayaan mayoritas yang intelektualitasnya di bawah rata-rata, dan mudah pula bagi mereka untuk membeli suara mayoritas yang kemampuan finansialnya lemah.",
      "Demokrasi berubah menjadi tirani ketika para demagog berhasil menduduki kursi kekuasaan melalui suara mayoritas. Di sinilah sistem yang indah itu berubah menjadi sebuah kapal yang arah pelayarannya tidak lagi ditentukan oleh keputusan para penumpang, melainkan oleh keputusan seorang nahkoda. Kendali penuh berada di tangan sang nahkoda, hukum pun bisa berubah mengikuti kehendaknya. Padahal, nahkoda ini dahulu dipilih dan dipercaya oleh para penumpang untuk mengemudikan kapal atas dasar keputusan mayoritas. Kini, semua itu hanya menjadi mimpi indah yang telah berlalu.",
      "Hanya sebuah cerita fiktif yang dapat dirasakan.",
    ],
  },
  {
    id: 3,
    title: "Language for reasoning : Bahasa Sebagai Fondasi Pemahaman & Penalaran",
    date: "17 Oktober 2026",
    content: [
      "Penguasaan bahasa bukan hanya tentang mengetahui kata, tetapi juga tentang memahami makna dan konsep yang diwakilinya.",
      "Ketika saya mengatakan, “Rindu kamu,” mungkin di dalam pikiran saudara muncul gambaran tentang sebuah perasaan: keinginan untuk bertemu seseorang yang telah lama jauh atau tidak dijumpai. Saudara dapat memahami ungkapan tersebut karena kata-kata yang digunakan sudah akrab dalam kehidupan sehari-hari. Kata-kata itu menghubungkan bahasa dengan pengalaman yang pernah saudara rasakan atau bayangkan.",
      "Namun, sekarang saya ingin memperkenalkan sebuah kata: *renjana*.",
      "Apakah saudara langsung memahami maknanya? Apakah kata tersebut mampu membentuk gambaran yang jelas di dalam pikiran saudara, sebagaimana kata *rindu*?",
      "Bagi sebagian orang, mungkin tidak. Bukan karena kata tersebut tidak memiliki makna, melainkan karena mereka belum mengenal atau memahami konsep yang diwakilinya. Padahal, *renjana* merupakan kosakata bahasa Indonesia yang merujuk pada perasaan hati yang kuat, seperti cinta kasih atau gairah.",
      "Fenomena sederhana ini membawa kita pada sebuah pertanyaan: bagaimana seseorang dapat memahami makna dari sebuah bahasa apabila ia bahkan belum mengenali konsep yang terkandung di dalamnya?",
      "Sekarang, mari kita beralih pada contoh kedua.",
      "Ketika saya mengatakan kata *terpelajar*, mungkin saudara membayangkan seseorang yang memperoleh pendidikan, memiliki pengetahuan, dan memahami berbagai hal melalui proses belajar. Namun, bagaimana jika saya menggunakan kata *intelektual*? Apakah saudara memahami maknanya? Jika iya, apakah saudara juga memahami perbedaan di antara keduanya?",
      "Sekilas, kedua kata tersebut mungkin tampak serupa. Namun, keduanya tidak sepenuhnya memiliki makna yang sama. *Terpelajar* merujuk pada seseorang yang memperoleh pendidikan atau memiliki pengetahuan, sedangkan *intelektual* lebih berkaitan dengan penggunaan kemampuan berpikir untuk memahami, mengkaji, dan mengembangkan gagasan.",
      "Perbedaan tersebut menunjukkan bahwa penguasaan bahasa tidak berhenti pada kemampuan mengenali kata. Lebih jauh dari itu, bahasa memungkinkan kita membedakan konsep-konsep yang sekilas tampak serupa, tetapi sebenarnya memiliki makna yang berbeda.",
      "Di sinilah saya melihat pentingnya penguasaan bahasa dalam proses berpikir manusia. Semakin luas kosakata yang kita pahami dan semakin dalam pemahaman kita terhadap maknanya, semakin banyak pula konsep yang dapat kita kenali, bedakan, dan ungkapkan secara tepat.",
      "Tentu saja, banyaknya kosakata yang dikuasai seseorang tidak secara otomatis menjadikannya lebih cerdas. Namun, pemahaman bahasa yang baik dapat membantu seseorang menangkap perbedaan makna, mengolah informasi, serta menyusun pemikiran dengan lebih terstruktur.",
      "Bagi saya, bahasa bukan sekadar alat untuk menyampaikan pikiran. Bahasa juga merupakan sarana yang membantu kita memahami pikiran orang lain, membentuk konsep di dalam benak kita, dan mengembangkan cara kita memandang dunia.",
      "Pemikiran inilah yang kemudian membawa saya pada persoalan yang lebih besar: pendidikan.",
      "Dalam proses belajar-mengajar, seorang pendidik tidak hanya bertugas menyampaikan informasi, tetapi juga memastikan bahwa informasi tersebut dapat dipahami oleh peserta didiknya. Sebab, keberhasilan menyampaikan materi tidak selalu berarti keberhasilan membuat seseorang memahami materi tersebut.",
      "Bayangkan seorang guru menghabiskan satu jam untuk menjelaskan sebuah pelajaran dengan menggunakan istilah-istilah yang belum dikenal oleh murid-muridnya. Alih-alih berfokus pada inti materi, mereka justru harus mengerahkan perhatian untuk memahami arti dari kata-kata yang digunakan oleh gurunya.",
      "Sebelum sempat mengolah informasi yang disampaikan, mereka sudah lebih dahulu berhadapan dengan hambatan bahasa. Akibatnya, perhatian yang seharusnya digunakan untuk memahami materi justru terbagi untuk menafsirkan istilah-istilah yang belum mereka kenal.",
      "Dalam keadaan seperti ini, persoalannya belum tentu terletak pada kemampuan murid untuk memahami pelajaran. Bisa jadi, terdapat jarak antara bahasa yang digunakan oleh pendidik dan bahasa yang mampu dipahami oleh peserta didiknya.",
      "Hal inilah yang menurut saya perlu mendapatkan perhatian lebih besar dalam dunia pendidikan. Seorang pendidik seharusnya tidak hanya menguasai materi yang diajarkan, tetapi juga mampu memilih bahasa yang sesuai dengan tingkat pemahaman murid-muridnya.",
      "Menggunakan bahasa yang sederhana bukan berarti merendahkan kualitas ilmu atau menyederhanakan kebenaran secara berlebihan. Justru, kemampuan menjelaskan sesuatu yang kompleks dengan bahasa yang mudah dipahami merupakan bagian penting dari proses menyampaikan pengetahuan.",
      "Sebab, tujuan pendidikan bukanlah sekadar membuat peserta didik mendengar dan mengingat informasi, melainkan membantu mereka memahami, mengolah, mempertanyakan, dan menggunakan informasi tersebut untuk membangun pemikiran mereka sendiri.",
      "Pada akhirnya, saya ingin mengajak kita melihat bahasa bukan hanya sebagai kumpulan kata yang digunakan untuk berkomunikasi, melainkan sebagai salah satu fondasi penting dalam proses memahami dunia.",
      "Sebab, sebelum seseorang mampu mengolah suatu gagasan, ia terlebih dahulu harus memahami apa yang sedang dikomunikasikan kepadanya. Dan sebelum pengetahuan dapat berkembang di dalam pikiran, makna dari pengetahuan itu harus terlebih dahulu dapat dijangkau oleh pemahaman.",
      "**Barangkali, salah satu persoalan mendasar dalam pendidikan bukan hanya tentang seberapa banyak ilmu yang disampaikan, tetapi juga tentang seberapa jauh bahasa yang digunakan mampu membawa ilmu tersebut ke dalam pemahaman peserta didik.**",
    ],
  },
];

// Mengubah *teks* menjadi miring dan **teks** menjadi tebal di dalam paragraf
function formatText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function Tulisan() {
  return (
    <section className="tulisan-page">
      <div className="tulisan-header">
        <Link to="/" className="back-link">
          <FaArrowLeft /> Kembali ke Beranda
        </Link>

        <span className="section-tag">TULISAN</span>
        <h1>Forum Menulis Saya</h1>
        <p>Tempat saya menuangkan pemikiran, cerita, dan pengalaman.</p>
      </div>

      <div className="tulisan-list">
        {posts.map((post) => (
          <article className="tulisan-card" key={post.id}>
            <span className="tulisan-date">{post.date}</span>
            <h2>{post.title}</h2>

            <div className="tulisan-body" lang="id" translate="no">
              {post.content.map((paragraph, index) => (
                <p key={index}>{formatText(paragraph)}</p>
              ))}
            </div>

            <p className="tulisan-author">- Algi Zaif -</p>

            <div className="tulisan-discuss">
              <span>Punya pendapat tentang tulisan ini? Yuk diskusi:</span>
              <div className="discuss-links">
                <a
                  href="https://www.instagram.com/zfalgiz_?igsh=MTJ0aGNkcWRicWR2MQ=="
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaInstagram /> Instagram
                </a>
                <a href="https://discord.gg/TWhrZHwpX" target="_blank" rel="noreferrer">
                  <FaDiscord /> Discord
                </a>
                <a href="https://wa.me/6281252340475" target="_blank" rel="noreferrer">
                  <FaWhatsapp /> WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Tulisan;
