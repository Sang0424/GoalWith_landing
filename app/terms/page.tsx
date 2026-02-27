import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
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
              이용약관
            </h1>
            <p className="mt-4 text-sm text-foreground/50">
              시행일: 2025년 11월 14일
            </p>
          </div>

          <div className="space-y-10 text-base leading-relaxed text-foreground/80">
            {/* 한국어 약관 섹션 */}
            <section className="space-y-8">
              <p className="text-lg font-medium text-foreground">
                본 이용약관은 LeeSangYeop(이하 &quot;서비스 제공자&quot;)이 광고
                지원 서비스로 제작한 모바일 기기용 GoalWith 앱(이하
                &quot;애플리케이션&quot;)에 적용됩니다. 애플리케이션을
                다운로드하거나 활용하는 즉시 귀하는 다음 약관에 자동으로
                동의하는 것으로 간주됩니다. 애플리케이션을 사용하기 전에 본
                약관을 철저히 읽고 이해하는 것이 좋습니다.
              </p>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  1. 저작권 및 무단 도용 금지
                </h2>
                <p>
                  애플리케이션, 애플리케이션의 일부 또는 당사의 상표를 무단으로
                  복제, 수정하는 행위는 엄격히 금지됩니다. 애플리케이션의 소스
                  코드를 추출하려는 시도, 애플리케이션을 다른 언어로 번역하거나
                  파생 버전을 만드는 행위는 허용되지 않습니다. 애플리케이션과
                  관련된 모든 상표, 저작권, 데이터베이스 권리 및 기타 지적
                  재산권은 서비스 제공자의 자산입니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  2. 서비스 수정 및 제공 영역
                </h2>
                <p>
                  서비스 제공자는 애플리케이션이 가능한 한 유용하고 효율적이
                  되도록 최선을 다하고 있습니다. 따라서 서비스 제공자는
                  언제든지, 어떠한 이유로든 애플리케이션을 수정하거나 서비스에
                  대해 요금을 청구할 권리를 보유합니다. 서비스 제공자는
                  애플리케이션 또는 해당 서비스에 대한 모든 요금이 귀하에게
                  명확하게 전달될 것임을 보증합니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  3. 개인 데이터 및 보안
                </h2>
                <p>
                  애플리케이션은 서비스를 제공하기 위해 귀하가 서비스 제공자에게
                  제공한 개인 데이터를 저장하고 처리합니다. 귀하의 휴대폰과
                  애플리케이션 접근에 대한 보안을 유지하는 것은 귀하의
                  책임입니다. 서비스 제공자는 귀하의 휴대폰을
                  탈옥(jailbreaking)하거나 루팅(rooting)하지 말 것을 강력히
                  권고합니다. 이러한 행위는 휴대폰을 맬웨어, 바이러스, 악성
                  프로그램에 노출시키고, 휴대폰의 보안 기능을 손상시키며,
                  애플리케이션이 올바르게 작동하지 않거나 전혀 작동하지 않게 할
                  수 있습니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  4. 제3자 서비스
                </h2>
                <p className="mb-3">
                  애플리케이션은 자체 이용약관을 가진 제3자 서비스를 활용합니다.
                  다음은 애플리케이션에서 사용하는 제3자 서비스 제공자의
                  이용약관 링크입니다:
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
                      href="https://www.google.com/analytics/terms/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Analytics for Firebase
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/terms/crashlytics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Firebase Crashlytics
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  5. 네트워크 연결 및 요금
                </h2>
                <p>
                  애플리케이션의 일부 기능은 활성 인터넷 연결을 필요로 합니다.
                  Wi-Fi에 접근할 수 없거나 데이터 허용량을 모두 소진하여
                  애플리케이션이 최대 용량으로 작동하지 않는 경우, 서비스
                  제공자는 책임을 질 수 없습니다. Wi-Fi 지역 밖에서
                  애플리케이션을 사용하는 경우, 모바일 네트워크 공급자의 계약
                  조건이 여전히 적용되며 데이터 사용료 또는 기타 제3자 요금이
                  부과될 수 있습니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  6. 책임의 한계
                </h2>
                <p>
                  기기가 충전된 상태를 유지하는 것은 귀하의 책임입니다. 기기의
                  배터리가 방전되어 서비스에 접근할 수 없는 경우, 서비스
                  제공자는 책임을 질 수 없습니다. 또한 서비스 제공자는 귀하에게
                  정보를 제공하기 위해 제3자로부터 정보를 받아 제공한다는 점을
                  유의하십시오. 서비스 제공자는 귀하가 이러한 기능에 전적으로
                  의존함으로써 발생하는 어떠한 직간접적인 손실에 대해서도 책임을
                  지지 않습니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  7. 응용 프로그램 업데이트 및 중단
                </h2>
                <p>
                  서비스 제공자는 요구 사항의 변경에 따라 언제든지 애플리케이션
                  업데이트를 요구할 수 있습니다. 귀하는 애플리케이션 업데이트가
                  제공될 때 이를 항상 수락하는 데 동의합니다. 서비스 제공자는
                  애플리케이션 제공을 중단할 수 있으며, 귀하에게 종료 통지를
                  제공하지 않고 언제든지 사용을 종료할 수 있습니다.
                </p>
              </div>

              <div className="rounded-2xl bg-brand-light/20 p-6">
                <h2 className="mb-4 text-xl font-bold text-brand-dark">
                  8. 사용자 생성 콘텐츠 (UGC) 및 커뮤니티 가이드라인
                </h2>
                <p className="mb-4">
                  귀하는 애플리케이션 내에서 다른 사용자에게 노출될 수 있는
                  콘텐츠를 생성할 때 다음 사항을 준수해야 합니다.
                </p>
                <ol className="ml-5 space-y-3 list-decimal font-medium text-foreground/90">
                  <li>
                    <strong>부적절한 콘텐츠 금지:</strong> 불법적, 유해함,
                    위협적, 비방적, 명예훼손적, 음란함, 외설적, 인종차별적, 또는
                    타인의 프라이버시를 침해하거나 혐오를 조장하는 콘텐츠를
                    게시할 수 없습니다.
                  </li>
                  <li>
                    <strong className="text-red-500">무관용 원칙:</strong>{" "}
                    서비스 제공자는 위와 같은 부적절한 콘텐츠나 악성 사용자에
                    대해 무관용 원칙(Zero-Tolerance Policy)을 적용합니다.
                  </li>
                  <li>
                    <strong>콘텐츠 관리 및 제재:</strong> 신고되거나
                    부적절하다고 판단되는 콘텐츠는 서비스 제공자에 의해{" "}
                    <strong>24시간 이내에 삭제</strong>될 수 있으며, 해당
                    콘텐츠를 게시한 사용자는 예고 없이 서비스 이용이{" "}
                    <strong>영구적으로 차단</strong>될 수 있습니다.
                  </li>
                  <li>
                    <strong>신고 및 차단 기능:</strong> 귀하는 애플리케이션
                    내에서 제공되는 &apos;신고&apos; 및 &apos;차단&apos; 기능을
                    사용하여 부적절한 콘텐츠나 사용자를 관리자에게 알릴 수
                    있습니다.
                  </li>
                </ol>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  9. 본 이용약관의 변경
                </h2>
                <p>
                  서비스 제공자는 주기적으로 이용약관을 업데이트할 수 있습니다.
                  변경 사항을 확인하기 위해 이 페이지를 정기적으로 검토하는 것이
                  좋습니다. 새로운 이용약관을 게시하여 변경 사항을 통지할
                  것입니다.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-bold text-foreground">
                  10. 문의하기
                </h2>
                <p>
                  이용약관에 대해 질문이나 제안 사항이 있으시면 주저하지 마시고{" "}
                  <a
                    href="mailto:lyc2004y@gmail.com"
                    className="text-brand hover:underline font-bold"
                  >
                    lyc2004y@gmail.com
                  </a>
                  으로 문의하십시오.
                </p>
              </div>
            </section>

            {/* 중간 구분선 */}
            <hr className="my-16 border-foreground/10" />

            {/* 영문 약관 섹션 */}
            <section className="space-y-6 text-sm text-foreground/60">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Terms & Conditions
              </h2>
              <p>
                These terms and conditions apply to the GoalWith app (hereby
                referred to as &quot;Application&quot;) for mobile devices that
                was created by LeeSangYeop (hereby referred to as &quot;Service
                Provider&quot;) as an Ad Supported service. Upon downloading or
                utilizing the Application, you are automatically agreeing to the
                following terms. It is strongly advised that you thoroughly read
                and understand these terms prior to using the Application.
              </p>

              <p>
                Unauthorized copying, modification of the Application, any part
                of the Application, or our trademarks is strictly prohibited.
                Any attempts to extract the source code of the Application,
                translate the Application into other languages, or create
                derivative versions are not permitted. All trademarks,
                copyrights, database rights, and other intellectual property
                rights related to the Application remain the property of the
                Service Provider.
              </p>

              <p>
                The Service Provider is dedicated to ensuring that the
                Application is as beneficial and efficient as possible. As such,
                they reserve the right to modify the Application or charge for
                their services at any time and for any reason. The Service
                Provider assures you that any charges for the Application or its
                services will be clearly communicated to you.
              </p>

              <p>
                The Application stores and processes personal data that you have
                provided to the Service Provider in order to provide the
                Service. It is your responsibility to maintain the security of
                your phone and access to the Application. The Service Provider
                strongly advise against jailbreaking or rooting your phone,
                which involves removing software restrictions and limitations
                imposed by the official operating system of your device. Such
                actions could expose your phone to malware, viruses, malicious
                programs, compromise your phone&apos;s security features, and
                may result in the Application not functioning correctly or at
                all.
              </p>

              <div className="py-4">
                <p className="mb-3 text-foreground/80 font-medium">
                  Please note that the Application utilizes third-party services
                  that have their own Terms and Conditions. Below are the links
                  to the Terms and Conditions of the third-party service
                  providers used by the Application:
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
                      href="https://www.google.com/analytics/terms/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Google Analytics for Firebase
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://firebase.google.com/terms/crashlytics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Firebase Crashlytics
                    </a>
                  </li>
                </ul>
              </div>

              <p>
                Please be aware that the Service Provider does not assume
                responsibility for certain aspects. Some functions of the
                Application require an active internet connection... By using
                the application, you accept responsibility for any such charges,
                including roaming data charges if you use the application
                outside of your home territory without disabling data roaming.
              </p>

              <p>
                In terms of the Service Provider&apos;s responsibility for your
                use of the application, it is important to note that while they
                strive to ensure that it is updated and accurate at all times,
                they do rely on third parties to provide information to them.
                The Service Provider accepts no liability for any loss, direct
                or indirect.
              </p>

              <p>
                The Service Provider may wish to update the application at some
                point. The Service Provider does not guarantee that it will
                always update the application so that it is relevant to you
                and/or compatible with the particular operating system version
                installed on your device. However, you agree to always accept
                updates to the application when offered to you. The Service
                Provider may also wish to cease providing the application and
                may terminate its use at any time without providing termination
                notice to you.
              </p>

              <div className="mt-8">
                <h3 className="text-base font-bold text-foreground mb-3">
                  User-Generated Content (UGC) and Community Guidelines
                </h3>
                <p className="mb-3">
                  When you create or upload content that may be visible to other
                  users, you must comply with the following:
                </p>
                <ol className="ml-5 space-y-2 list-decimal">
                  <li>
                    <strong>Prohibited Content:</strong> You may not post
                    content that is illegal, harmful, threatening, defamatory,
                    obscene, pornographic, racially offensive, invasive of
                    privacy, or promotes hatred and violence.
                  </li>
                  <li>
                    <strong>Zero-Tolerance Policy:</strong> The Service Provider
                    maintains a <strong>zero-tolerance policy</strong> regarding
                    objectionable content and abusive users.
                  </li>
                  <li>
                    <strong>Moderation and Penalties:</strong> Any content
                    reported or deemed objectionable will be{" "}
                    <strong>removed within 24 hours</strong>. Users who violate
                    these terms may be <strong>permanently banned</strong> from
                    the Application without prior notice.
                  </li>
                  <li>
                    <strong>Reporting and Blocking:</strong> You can use the
                    &apos;Report&apos; and &apos;Block&apos; features within the
                    Application to notify the Service Provider of any
                    objectionable content or users.
                  </li>
                </ol>
              </div>

              <div className="pt-6">
                <h3 className="font-bold text-foreground">
                  Changes to These Terms and Conditions
                </h3>
                <p>
                  The Service Provider may periodically update their Terms and
                  Conditions. Therefore, you are advised to review this page
                  regularly for any changes.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="font-bold text-foreground">Contact Us</h3>
                <p>
                  If you have any questions or suggestions about the Terms and
                  Conditions, please do not hesitate to contact the Service
                  Provider at{" "}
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
