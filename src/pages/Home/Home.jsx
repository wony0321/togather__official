import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import Service from "@/pages/Service/Service";
import Pricing, { PricingFaq } from "@/pages/Pricing/Pricing";
import Guide from "@/pages/Guide/Guide";
import Team from "@/pages/Team/Team";
import Contact from "@/pages/Contact/Contact";

const HEADLINE_LINE_1 = "교회 운영을 하나로";
const HEADLINE_LINE_2 = "성도와 더 가까이";
const TYPING_SPEED_MS = 100;
const LINE_GAP_MS = 500;

function useTypingHeadline() {
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");

  useEffect(() => {
    let i = 0;
    let line2Timer;
    let line2Interval;
    const line1Interval = setInterval(() => {
      i += 1;
      setLine1(HEADLINE_LINE_1.slice(0, i));
      if (i >= HEADLINE_LINE_1.length) {
        clearInterval(line1Interval);
        line2Timer = setTimeout(() => {
          let j = 0;
          line2Interval = setInterval(() => {
            j += 1;
            setLine2(HEADLINE_LINE_2.slice(0, j));
            if (j >= HEADLINE_LINE_2.length) clearInterval(line2Interval);
          }, TYPING_SPEED_MS);
        }, LINE_GAP_MS);
      }
    }, TYPING_SPEED_MS);

    return () => {
      clearInterval(line1Interval);
      clearInterval(line2Interval);
      clearTimeout(line2Timer);
    };
  }, []);

  return [line1, line2];
}

export default function Home() {
  const [headlineLine1, headlineLine2] = useTypingHeadline();

  return (
    <div>
      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden min-h-[calc(100svh-4rem)] flex items-center bg-bluegrey-1 pt-16 pb-24 scroll-mt-16"
      >
        {/* 배경 글로우 */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(900px 480px at 50% 0%, rgba(61,85,136,0.16) 0%, rgba(61,85,136,0.06) 42%, rgba(250,250,251,0) 72%)",
          }}
        />

        {/* 배경 워터마크 텍스트 (좌우 무한 이동) */}
        <div className="absolute inset-x-0 bottom-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((i) => (
              <span
                key={i}
                className="text-[9vw] font-extrabold text-blue-1 whitespace-nowrap tracking-tight px-10"
              >
                To Gather To Gether To Father
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full px-6">
          {/* 헤드라인 */}
          <div className="text-center">
            <span className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-white border border-blue-2 text-xs md:text-sm font-semibold text-primary shadow-sm">
              중소형 교회를 위한 All-in-One 웹·앱 서비스
            </span>
            <h1 className="relative text-4xl md:text-5xl font-bold text-blue-10 leading-relaxed">
              {/* 공간 확보용: 최종 텍스트를 보이지 않게 렌더링해 타이핑 중 높이 변화를 막음 */}
              <span className="invisible" aria-hidden="true">
                {HEADLINE_LINE_1}<br />
                <span className="block">{HEADLINE_LINE_2}</span>
              </span>
              <span className="absolute inset-0">
                {headlineLine1}<br />
                <span className="text-primary">{headlineLine2}</span>
              </span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-grey-8 leading-relaxed">
              홈페이지·앱·스마트 주보·교적부를 한 번에.
              <br className="sm:hidden" /> 개발팀 없이도 교회가 직접 운영합니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold shadow-lg shadow-blue-2 hover:bg-blue-7 transition-colors"
              >
                도입 문의하기
              </a>
              <a
                href="#service"
                className="px-6 py-3 rounded-full bg-white border border-blue-2 text-sm font-semibold text-primary hover:border-primary transition-colors"
              >
                서비스 둘러보기
              </a>
            </div>
          </div>

          {/* 디바이스 목업: 웹 + 앱 */}
          <div className="relative mx-auto mt-14 w-full max-w-4xl">
            <img
              src="/mockups/hero-web.webp"
              alt="ToGather로 만든 교회 홈페이지 화면"
              className="w-[82%] sm:w-[76%] mx-auto"
            />
            <img
              src="/mockups/hero-app.webp"
              alt="ToGather 교회 앱 홈 화면"
              className="floating-badge absolute right-0 bottom-6 w-[26%] sm:w-[22%] drop-shadow-2xl"
            />

            {/* 떠다니는 해시태그 */}
            <span
              className="floating-badge absolute -top-4 left-0 sm:left-4 inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 bg-white border border-blue-2 rounded-full text-xs sm:text-base font-semibold text-primary whitespace-nowrap shadow-sm"
              style={{ animationDelay: "0s" }}
              aria-hidden="true"
            >
              # 스마트 주보
            </span>
            <span
              className="floating-badge absolute top-10 right-0 sm:right-2 inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-1 rounded-full text-xs sm:text-base font-semibold text-primary whitespace-nowrap"
              style={{ animationDelay: "0.8s" }}
              aria-hidden="true"
            >
              # 같이, 가치있게
            </span>
            <span
              className="floating-badge absolute bottom-28 left-0 sm:-left-2 inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-9 rounded-full text-xs sm:text-base font-semibold text-blue-1 whitespace-nowrap"
              style={{ animationDelay: "1.8s" }}
              aria-hidden="true"
            >
              # 교적부
            </span>
            <span
              className="floating-badge hidden sm:inline-flex absolute bottom-12 left-16 items-center px-5 py-2.5 bg-white border border-blue-2 rounded-full text-base font-semibold text-primary whitespace-nowrap shadow-sm"
              style={{ animationDelay: "2.8s" }}
              aria-hidden="true"
            >
              # 성경 필사
            </span>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-blue-10 mb-4">흩어진 교회 업무를 한 곳에서</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="reveal-card bg-bluegrey-2 rounded-2xl p-6">
              <h3 className="font-semibold text-bluegrey-8 mb-4 text-lg flex items-center gap-2">
                지금까지는
              </h3>
              <ul className="space-y-3 text-sm text-bluegrey-8">
                {[
                  "주보 제작, 웹사이트 제작, 등 여러 외주 업체를 사용했어요",
                  "교인정보를 한눈에 보기 어려웠어요",
                  "성도들이 머물고 소통할 수 있는 온라인 공간이 부족했어요",
                  "노후화된 웹사이트로 인해 원하는 정보를 찾기가 어려웠어요"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <X className="w-4 h-4 text-grey-6 mt-0.5 shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal-card bg-white border border-blue-6 rounded-2xl p-6">
              <h3 className="font-semibold text-primary mb-4 text-lg flex items-center gap-2">
                ToGather에서는
              </h3>
              <ul className="space-y-3 text-blue-8">
                {[
                  "스마트주보로 주보를 직접 만들고 모바일로 바로 전달해요",
                  "웹사이트 내용도 담당자가 직접 쉽게 수정해요",
                  "모바일 요람으로 성도들을 한눈에 확인해요",
                  "성경 타자·성경 읽기를 성도들과 함께해요",
                  "깔끔한 웹사이트에서 원하는 정보를 쉽게 찾아요",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>


      <Service />
      <Pricing />
      <Guide />
      <Team />
      <Contact />
      <PricingFaq />
    </div>
  );
}
