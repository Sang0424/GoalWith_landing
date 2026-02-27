import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        {/* 뒤로가기 버튼 */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} />
          홈으로 돌아가기
        </Link>

        {/* 컨텐츠 박스 */}
        <div className="overflow-hidden rounded-3xl border border-foreground/5 bg-white p-8 shadow-sm sm:p-12 md:p-16">
          <div className="mb-12 border-b border-foreground/5 pb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              개인정보처리방침
            </h1>
            <p className="mt-4 text-sm text-foreground/50">
              시행일: 2025년 11월 14일
            </p>
          </div>

          <div className="space-y-10 text-base leading-relaxed text-foreground/80">
            {/* 한국어 방침 섹션 */}
            <section className="space-y-8">
              <p className="text-lg font-medium text-foreground">
                본 개인정보 처리방침은 LeeSangYeop(이하 &quot;서비스
                제공자&quot;)이 광고 지원 서비스로 제작한 모바일 기기용 GoalWith
                앱(이하 &quot;애플리케이션&quot;)에 적용됩니다. 본 서비스는
                &quot;있는 그대로&quot; 사용하도록 제공됩니다.
              </p>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  1. 정보 수집 및 이용
                </h2>
                <p className="mb-3">
                  애플리케이션은 귀하가 다운로드하고 사용할 때 정보를
                  수집합니다. 이 정보에는 다음과 같은 정보가 포함될 수 있습니다.
                </p>
                <ul className="ml-5 list-disc space-y-2 text-foreground/90">
                  <li>귀하의 기기 인터넷 프로토콜 주소 (예: IP 주소)</li>
                  <li>
                    귀하가 방문한 애플리케이션 페이지, 방문 시간 및 날짜, 해당
                    페이지에서 보낸 시간
                  </li>
                  <li>애플리케이션에서 보낸 시간</li>
                  <li>모바일 기기에서 사용하는 운영체제</li>
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  2. 위치 정보 수집
                </h2>
                <p className="mb-3">
                  애플리케이션은 귀하의 모바일 기기 위치에 대한{" "}
                  <strong>정확한</strong> 정보는 수집하지 않습니다.
                  애플리케이션은 귀하의 기기 위치를 수집하며, 이는 서비스
                  제공자가 귀하의 <strong>대략적인</strong> 지리적 위치를
                  파악하고 다음과 같은 방식으로 활용하는 데 도움이 됩니다:
                </p>
                <ul className="ml-5 list-disc space-y-3 text-foreground/90">
                  <li>
                    <strong>지리 위치 서비스:</strong> 서비스 제공자는 위치
                    데이터를 활용하여 개인화된 콘텐츠, 관련 추천, 위치 기반
                    서비스와 같은 기능을 제공합니다.
                  </li>
                  <li>
                    <strong>분석 및 개선:</strong> 집계되고 익명화된 위치
                    데이터는 서비스 제공자가 사용자 행동을 분석하고, 트렌드를
                    파악하며, 애플리케이션의 전반적인 성능과 기능을 개선하는 데
                    도움이 됩니다.
                  </li>
                  <li>
                    <strong>타사 서비스:</strong> 서비스 제공자는 주기적으로
                    익명화된 위치 데이터를 외부 서비스로 전송할 수 있습니다.
                    이러한 서비스는 애플리케이션을 개선하고 서비스를 최적화하는
                    데 도움을 줍니다.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  3. 개인 식별 정보 및 연락
                </h2>
                <p>
                  서비스 제공자는 귀하가 제공한 정보를 사용하여 중요한 정보,
                  필수 공지 및 마케팅 프로모션을 제공하기 위해 수시로 귀하에게
                  연락할 수 있습니다. 더 나은 경험을 위해, 애플리케이션을
                  사용하는 동안 이메일, 이름, 유형을 포함하되 이에 국한되지 않는
                  특정 개인 식별 정보를 제공하도록 귀하에게 요구할 수 있습니다.
                  수집된 정보는 본 방침에 따라 유지 및 사용됩니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  4. 제3자 접근 및 활용
                </h2>
                <p className="mb-3">
                  집계되고 익명화된 데이터만 외부 서비스로 전송되며, 서비스
                  제공자는 본 방침에 설명된 방식에 따라 귀하의 정보를 제3자와
                  공유할 수 있습니다. 애플리케이션에서 사용하는 제3자 서비스
                  제공자의 개인정보 처리방침 링크는 다음과 같습니다:
                </p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-brand font-medium">
                  <li>
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Play Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://developers.google.com/admob/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      AdMob
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/policies/analytics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Analytics for Firebase
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/support/privacy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Firebase Crashlytics
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-foreground/5 p-6 space-y-3">
                <h2 className="text-xl font-bold text-foreground">
                  5. 정보의 예외적 공개
                </h2>
                <p>
                  서비스 제공자는 다음과 같은 경우 수집된 정보를 공개할 수
                  있습니다:
                </p>
                <ul className="ml-5 list-disc space-y-2 text-foreground/80">
                  <li>법률에서 요구하는 경우 (예: 소환장 등 법적 절차 준수)</li>
                  <li>
                    서비스 제공자의 권리 및 타인의 안전 보호, 사기 조사, 정부
                    요청 응답을 위해 공개가 필요하다고 선의로 믿는 경우
                  </li>
                  <li>
                    당사를 대신하여 일하며 독립적인 사용 권한이 없는 신뢰할 수
                    있는 서비스 제공자와 공유하는 경우
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  6. 정보 수집 거부 (Opt-Out) 및 데이터 보유
                </h2>
                <p className="mb-4">
                  <strong>거부권:</strong> 귀하는 애플리케이션을
                  제거(uninstall)함으로써 모든 정보 수집을 쉽게 중단할 수
                  있습니다. 표준 제거 프로세스를 활용하십시오.
                </p>
                <p>
                  <strong>보유 정책:</strong> 귀하가 제공한 데이터의 삭제를
                  원하시면{" "}
                  <a
                    href="mailto:lyc2004y@gmail.com"
                    className="font-bold text-brand hover:underline"
                  >
                    lyc2004y@gmail.com
                  </a>
                  으로 연락해 주시기 바라며, 합리적인 시간 내에 처리해 드립니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  7. 아동 개인정보 보호
                </h2>
                <p>
                  본 애플리케이션은 13세 미만의 아동을 대상으로 하지 않으며,
                  고의로 정보를 수집하지 않습니다. 만약 13세 미만의 아동이
                  개인정보를 제공한 사실을 인지하신 부모 또는 보호자는 당사로
                  연락 주시면 즉시 삭제 조치하겠습니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  8. 연락처 및 동의
                </h2>
                <p>
                  본 애플리케이션을 사용함으로써, 귀하는 본 처리방침에 명시된
                  대로 귀하의 정보를 처리하는 데 동의하는 것입니다. 질문이
                  있으시면 언제든지{" "}
                  <a
                    href="mailto:lyc2004y@gmail.com"
                    className="font-bold text-brand hover:underline"
                  >
                    lyc2004y@gmail.com
                  </a>
                  으로 문의해 주시기 바랍니다.
                </p>
              </div>
            </section>

            {/* 중간 구분선 */}
            <hr className="my-16 border-foreground/10" />

            {/* 영문 방침 섹션 */}
            <section className="space-y-6 text-sm text-foreground/60">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Privacy Policy
              </h2>
              <p>
                This privacy policy applies to the GoalWith app (hereby referred
                to as &quot;Application&quot;) for mobile devices that was
                created by LeeSangYeop (hereby referred to as &quot;Service
                Provider&quot;) as an Ad Supported service. This service is
                intended for use &quot;AS IS&quot;.
              </p>

              <div className="space-y-4">
                <h3 className="text-base font-bold text-foreground">
                  Information Collection and Use
                </h3>
                <p>
                  The Application collects information when you download and use
                  it. This information may include information such as:
                </p>
                <ul className="ml-5 list-disc space-y-1">
                  <li>
                    Your device&apos;s Internet Protocol address (e.g. IP
                    address)
                  </li>
                  <li>
                    The pages of the Application that you visit, the time and
                    date of your visit, the time spent on those pages
                  </li>
                  <li>
                    The time spent on the Application and operating system you
                    use
                  </li>
                </ul>
              </div>

              <p>
                The Application collects your device&apos;s location, which
                helps the Service Provider determine your approximate
                geographical location to provide Geolocation Services, Analytics
                and Improvements, and transmit to Third-Party Services to
                enhance the Application.
              </p>

              <div className="py-4">
                <p className="mb-3 text-foreground/80 font-medium">
                  Below are the links to the Privacy Policy of the third-party
                  service providers used by the Application:
                </p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-brand">
                  <li>
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Play Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.google.com/admob/answer/6128543?hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      AdMob
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/support/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Analytics for Firebase
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/support/privacy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Firebase Crashlytics
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 mt-6">
                <h3 className="text-base font-bold text-foreground">
                  Children & Security
                </h3>
                <p>
                  The Service Provider does not knowingly collect personally
                  identifiable information from children under 13 years of age.
                  In the case the Service Provider discover that a child under
                  13 has provided personal information, the Service Provider
                  will immediately delete this from their servers.
                </p>
                <p>
                  The Service Provider is concerned about safeguarding the
                  confidentiality of your information and provides physical,
                  electronic, and procedural safeguards.
                </p>
              </div>

              <div className="pt-6">
                <h3 className="font-bold text-foreground">Contact Us</h3>
                <p>
                  If you have any questions regarding privacy while using the
                  Application, please contact the Service Provider via email at{" "}
                  <a
                    href="mailto:lyc2004y@gmail.com"
                    className="text-brand hover:underline"
                  >
                    lyc2004y@gmail.com
                  </a>
                  .
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
