import type { Metadata } from "next";
import Image from "next/image";
import { ScrollMotion } from "@/app/components/scrollMotion";
import { SiteNavigation } from "@/app/components/siteNavigation";

export const metadata: Metadata = {
  title: "スキル",
};

export default function Page() {
  return (
    <div>
      <div className="skills-wrapper site-page">
        <SiteNavigation />
        <ScrollMotion />
        <h1 id="skills-title">スキル</h1>
        <div className="skills-contents">
          <div id="skills-container">
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=7ej5ASIwdQXG&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Go</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=B1VZ9ZRl8Vwt&format=png&color=FFFFFF"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Rust</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/000000/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>ReactJS</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=rY6agKizO9eb&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>VueJS</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/nodejs.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>NodeJS</span>
              </div>
            </div>
            {/* <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/redux.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Redux</span>
              </div>
            </div> */}

            {/* <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/firebase.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Firebase</span>
              </div>
            </div> */}

            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=4PiNHtUJVbLs&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>TailwindCSS</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/bootstrap.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Bootstrap</span>
              </div>
            </div>

            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/html-5--v1.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>HTML5</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/css3.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>CSS3</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/javascript--v1.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>JavaScript</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=wpZmKzk11AzJ&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>TypeScript</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/java-coffee-cup-logo--v1.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Java</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/offices/48/000000/php-logo.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>PHP</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/python--v1.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Python</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/c-plus-plus-logo.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>C++</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/mysql-logo.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>MySQL</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=nrY6pkbRkJCi&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>MariaDB</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/postgreesql.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>PostgreSQL</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/amazon-web-services.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>AWS</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/ios-filled/48/1169ae/jquery.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>jQuery</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/glyph-neue/48/ffffff/github.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>GitHub</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/color/48/000000/wordpress.png"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>WordPress</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=dJjTWMogzFzg&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Vite</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 512 118"
                >
                  <path
                    fill="#ffffff"
                    d="m241.17 1.263l-.265 31.752l.265-.118c30.345-7.55 36.845 13.056 36.845 23.024v39.685h-18.21V57.069c0-5.889-2.886-14.287-18.635-9.42v47.957h-17.825V4.963zm195.808 56.91v37.403h-16.926V58.173l-.01-.47c-.256-6.461-5.789-15.044-17.6-9.506v47.378h-18.557l-.003-37.788c-.083-5.459-2.053-13.328-17.62-11.983v49.77H348.91V35.783l.5-.307c4.195-2.584 26.332-9.414 44.096 1.342c29.837-14.858 43.47 1.15 43.47 21.357M311.458 12.263v19.54h22.867v14.66h-22.012v24.158c0 3.33.118 5.76.978 7.19q8.016 6.913 21.034 1.776l1.47 14.472q-26.757 7.634-36.658-5.377c-3.537-3.967-5.293-9.419-5.293-16.309V16.086z"
                  />
                  <path
                    fill="#4065C5"
                    d="M446.854 31.858h19.331l13.064 20.179l12.044-20.179h19.05l-21.502 30.777L512 95.576h-20.021l-13.381-22.151l-13.381 22.151h-19.403l23.337-32.941z"
                  />
                  <path
                    fill="#f8f6f6"
                    d="m127.035 29.938l52.247 22.029v15.307l-52.247 21.722l-4.144-15.055l38.636-14.5l-38.636-14.555zm-74.788 0L0 51.967v15.307l52.247 21.722l4.144-15.055l-38.636-14.5l38.636-14.555z"
                  />
                  <path
                    fill="#4065C5"
                    d="M101.084 0h17.973L79.129 117.031H60.225z"
                  />
                </svg>
                <span>htmx</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 256 330"
                >
                  <path
                    fill="#FF5B11"
                    d="M134.129.029q1.315-.17 2.319.662a1256 1256 0 0 1 69.573 93.427q24.141 36.346 41.082 76.862q27.055 72.162-28.16 125.564q-48.313 40.83-111.318 31.805q-75.312-15.355-102.373-87.133Q-1.796 217.85.614 193.51q4.014-41.896 19.878-80.838q6.61-15.888 17.228-29.154a382 382 0 0 1 16.565 21.203q3.66 3.825 7.62 7.289Q92.138 52.013 134.13.029"
                    opacity=".993"
                  />
                  <path
                    fill="#FF9758"
                    d="M129.49 53.7q36.47 42.3 65.93 90.114a187.3 187.3 0 0 1 15.24 33.13q12.507 49.206-26.836 81.169q-38.05 26.774-83.488 15.902q-48.999-15.205-56.653-65.929q-1.857-15.993 3.314-31.142a225.4 225.4 0 0 1 17.89-35.78l19.878-29.155a5510 5510 0 0 0 44.726-58.31"
                  />
                </svg>
                <span>Hono</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 128 128"
                >
                  <path d="M113.744 41.999a19 19 0 0 0-.8-.772c-.272-.246-.528-.524-.8-.771s-.528-.525-.8-.771c-.272-.247-.528-.525-.8-.772s-.528-.524-.8-.771s-.528-.525-.8-.772s-.528-.524-.8-.771c7.936 7.52 12.483 17.752 12.656 28.481c0 25.565-26.912 46.363-60 46.363c-18.528 0-35.104-6.526-46.128-16.756l.8.772l.8.771l.8.772l.8.771l.8.772l.8.771l.8.771c11.008 10.662 27.952 17.527 46.928 17.527c33.088 0 60-20.797 60-46.285c0-10.893-4.864-21.215-13.456-29.33" />
                  <path
                    fill="#fbf0df"
                    d="M116.8 65.08c0 23.467-25.072 42.49-56 42.49s-56-19.023-56-42.49c0-14.55 9.6-27.401 24.352-35.023S53.088 14.628 60.8 14.628S75.104 21 92.448 30.058C107.2 37.677 116.8 50.53 116.8 65.08"
                  />
                  <path
                    fill="#f6dece"
                    d="M116.8 65.08a32.3 32.3 0 0 0-1.28-8.918c-4.368 51.377-69.36 53.846-94.912 38.48c11.486 8.584 25.66 13.144 40.192 12.928c30.88 0 56-19.054 56-42.49"
                  />
                  <path
                    fill="#fffefc"
                    d="M39.248 27.234c7.152-4.135 16.656-11.896 26-11.911a15.4 15.4 0 0 0-4.448-.695c-3.872 0-8 1.93-13.2 4.83c-1.808 1.018-3.68 2.144-5.664 3.317c-3.728 2.222-8 4.736-12.8 7.251C13.904 37.972 4.8 51.071 4.8 65.08v1.836c9.696-33.033 27.312-35.547 34.448-39.682"
                  />
                  <path
                    fill="#ccbea7"
                    d="M56.192 18.532A24.55 24.55 0 0 1 53.867 29.1a25.4 25.4 0 0 1-6.683 8.671c-.448.386-.096 1.127.48.91c5.392-2.02 12.672-8.068 9.6-20.272c-.128-.695-1.072-.51-1.072.123m3.632 0a24.5 24.5 0 0 1 3.646 10.12c.445 3.587.08 7.224-1.07 10.662c-.192.54.496 1.003.88.556c3.504-4.32 6.56-12.899-2.592-22.156c-.464-.4-1.184.216-.864.756zm4.416-.262a25.7 25.7 0 0 1 7.521 7.925A24.7 24.7 0 0 1 75.2 36.414c-.016.13.02.26.101.365a.543.543 0 0 0 .718.117a.5.5 0 0 0 .221-.313c1.472-5.384.64-14.564-11.472-19.332c-.64-.246-1.056.587-.528.957zM34.704 34.315a27.4 27.4 0 0 0 9.91-5.222a26.3 26.3 0 0 0 6.842-8.663c.288-.556 1.2-.34 1.056.277c-2.768 12.343-12.032 14.92-17.792 14.58c-.608.016-.592-.802-.016-.972"
                  />
                  <path d="M60.8 111.443c-33.088 0-60-20.798-60-46.363c0-15.429 9.888-29.823 26.448-38.448c4.8-2.469 8.912-4.953 12.576-7.128c2.016-1.203 3.92-2.33 5.76-3.379C51.2 12.916 56 10.771 60.8 10.771s8.992 1.852 14.24 4.845c1.6.88 3.2 1.836 4.912 2.885c3.984 2.376 8.48 5.06 14.4 8.131c16.56 8.625 26.448 23.004 26.448 38.448c0 25.565-26.912 46.363-60 46.363m0-96.814c-3.872 0-8 1.928-13.2 4.829c-1.808 1.018-3.68 2.144-5.664 3.317c-3.728 2.222-8 4.736-12.8 7.251C13.904 37.972 4.8 51.071 4.8 65.08c0 23.436 25.12 42.506 56 42.506s56-19.07 56-42.506c0-14.01-9.104-27.108-24.352-35.023c-6.048-3.086-10.768-5.986-14.592-8.27c-1.744-1.033-3.344-1.99-4.8-2.838c-4.848-2.778-8.384-4.32-12.256-4.32" />
                  <path
                    fill="#b71422"
                    d="M72.08 76.343c-.719 2.839-2.355 5.383-4.672 7.267a11.07 11.07 0 0 1-6.4 2.9a11.13 11.13 0 0 1-6.608-2.9c-2.293-1.892-3.906-4.436-4.608-7.267a1.1 1.1 0 0 1 .05-.5a1.1 1.1 0 0 1 .272-.428a1.19 1.19 0 0 1 .958-.322h19.744a1.19 1.19 0 0 1 .947.33a1.07 1.07 0 0 1 .317.92"
                  />
                  <path
                    fill="#ff6164"
                    d="M54.4 83.733a11.24 11.24 0 0 0 6.592 2.932a11.24 11.24 0 0 0 6.576-2.932a17 17 0 0 0 1.6-1.65a10.9 10.9 0 0 0-3.538-2.564a11.3 11.3 0 0 0-4.302-1a10.1 10.1 0 0 0-4.549 1.192a9.7 9.7 0 0 0-3.451 3.097c.368.323.688.632 1.072.925"
                  />
                  <path d="M54.656 82.514a8.5 8.5 0 0 1 2.97-2.347a8.8 8.8 0 0 1 3.734-.862a9.78 9.78 0 0 1 6.4 2.608c.368-.386.72-.787 1.056-1.188c-2.035-1.87-4.726-2.933-7.536-2.978a10.5 10.5 0 0 0-4.335.975a10.1 10.1 0 0 0-3.489 2.666q.568.595 1.2 1.126" />
                  <path d="M60.944 87.436a12.08 12.08 0 0 1-7.12-3.086c-2.477-2.02-4.22-4.75-4.976-7.791c-.054-.27-.045-.55.027-.817a1.8 1.8 0 0 1 .389-.726a2.25 2.25 0 0 1 .81-.595a2.3 2.3 0 0 1 .998-.192h19.744c.343-.007.683.06.996.196a2.3 2.3 0 0 1 .812.591c.182.212.313.46.382.728c.07.267.076.545.018.815c-.756 3.042-2.5 5.771-4.976 7.791a12.08 12.08 0 0 1-7.104 3.086m-9.872-11.417c-.256 0-.32.108-.336.139c.676 2.638 2.206 4.999 4.368 6.742a10.12 10.12 0 0 0 5.84 2.7a10.2 10.2 0 0 0 5.84-2.67c2.155-1.745 3.679-4.106 4.352-6.741a.33.33 0 0 0-.14-.113a.35.35 0 0 0-.18-.026z" />
                  <path
                    fill="#febbd0"
                    d="M85.152 77.3c5.17 0 9.36-2.377 9.36-5.308s-4.19-5.307-9.36-5.307s-9.36 2.376-9.36 5.307s4.19 5.307 9.36 5.307zm-48.432 0c5.17 0 9.36-2.377 9.36-5.308s-4.19-5.307-9.36-5.307s-9.36 2.376-9.36 5.307s4.19 5.307 9.36 5.307z"
                  />
                  <path d="M41.12 69.863a9.05 9.05 0 0 0 4.902-1.425a8.6 8.6 0 0 0 3.254-3.812a8.2 8.2 0 0 0 .508-4.913a8.4 8.4 0 0 0-2.408-4.357a8.9 8.9 0 0 0-4.514-2.33a9.1 9.1 0 0 0-5.096.48a8.76 8.76 0 0 0-3.96 3.131a8.3 8.3 0 0 0-1.486 4.725c0 2.252.927 4.412 2.577 6.005c1.65 1.594 3.888 2.492 6.223 2.496m39.632 0a9.05 9.05 0 0 0 4.915-1.403a8.6 8.6 0 0 0 3.275-3.802a8.2 8.2 0 0 0 .528-4.917a8.4 8.4 0 0 0-2.398-4.368a8.9 8.9 0 0 0-4.512-2.344a9.1 9.1 0 0 0-5.103.473a8.76 8.76 0 0 0-3.967 3.13a8.3 8.3 0 0 0-1.49 4.73c-.004 2.245.914 4.4 2.555 5.994c1.64 1.593 3.869 2.495 6.197 2.507" />
                  <path
                    fill="#fff"
                    d="M38.4 61.902a3.4 3.4 0 0 0 1.844-.531c.547-.35.974-.847 1.227-1.43a3.1 3.1 0 0 0 .195-1.847a3.16 3.16 0 0 0-.902-1.639a3.35 3.35 0 0 0-1.696-.878a3.43 3.43 0 0 0-1.916.179a3.3 3.3 0 0 0-1.489 1.176a3.1 3.1 0 0 0-.559 1.776c0 .844.347 1.654.964 2.253a3.37 3.37 0 0 0 2.332.94zm39.632 0a3.4 3.4 0 0 0 1.844-.531c.547-.35.974-.847 1.227-1.43a3.1 3.1 0 0 0 .195-1.847a3.16 3.16 0 0 0-.902-1.639a3.35 3.35 0 0 0-1.696-.878a3.43 3.43 0 0 0-1.916.179a3.3 3.3 0 0 0-1.489 1.176a3.1 3.1 0 0 0-.559 1.776c0 .84.342 1.644.953 2.242c.61.598 1.44.94 2.311.952z"
                  />
                </svg>
                <span>Bun</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 128 128"
                >
                  <path
                    fill="#5c4ee5"
                    d="M77.941 44.5v36.836L46.324 62.918V26.082zm0 0"
                  />
                  <path
                    fill="#4040b2"
                    d="m81.41 81.336l31.633-18.418V26.082L81.41 44.5zm0 0"
                  />
                  <path
                    fill="#5c4ee5"
                    d="M11.242 42.36L42.86 60.776V23.941L11.242 5.523zm66.699 43.015L46.324 66.957v36.82l31.617 18.418zm0 0"
                  />
                </svg>
                <span>Terraform</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=19313&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Lightroom</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=13677&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Photoshop</span>
              </div>
            </div>
            <div className="bar">
              <div className="info">
                <Image
                  src="https://img.icons8.com/?size=100&id=e57Y1CnsOasB&format=png&color=000000"
                  alt="skill"
                  width={48}
                  height={48}
                />
                <span>Adobe&nbsp;Premiere</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
