/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Boot Engine
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    const Engine = {

        started: false,

        /**
         * Запуск Boot
         */
        async start() {

            if (this.started)
                return;

            this.started = true;

            this.printHeader();

            this.updateMenuVersion();

            const engine =
                TGRPG.Boot.Storage.getEngine();

            switch (engine) {

                case "nextgen":

                    await TGRPG.Boot.NextGenLauncher.start();

                    break;

                case "classic":

                default:

                    await TGRPG.Boot.ClassicLauncher.start();

                    break;

            }

            this.finish();

        },

        /**
         * Информация в консоли
         */
        printHeader() {

            console.group("TG-RPG");

            console.log(
                "Version:",
                TGRPG.Version.getFullVersion()
            );

            console.log(
                "Build:",
                TGRPG.Version.build
            );

            console.log(
                "Stage:",
                TGRPG.Version.stage
            );

            console.log(
                "Engine:",
                TGRPG.Boot.Storage.getEngine()
            );

            console.groupEnd();

        },

        /**
         * Надпись в меню
         */
        updateMenuVersion() {

            const el =
                document.getElementById("menu-version");

            if (!el)
                return;

            const engine =
                TGRPG.Boot.Storage.getEngine();

            const title =
                engine === "classic"
                    ? "Classic"
                    : "NextGen";

            el.innerHTML =
                `${title} ${TGRPG.Version.getFullVersion()}<br>Build ${TGRPG.Version.build}`;

        },

        /**
         * Переключение движка
         */
        async switchEngine(engine) {

            if (
                engine !== "classic" &&
                engine !== "nextgen"
            )
                return;

            TGRPG.Boot.Storage.setEngine(engine);

            location.reload();

        },

        /**
         * Завершение загрузки
         */
        finish() {

            const splash =
                document.getElementById("splash-screen");

            if (splash) {

                splash.classList.add("hidden");

            }

            console.log(
                "Boot finished in",
                TGRPG.Boot.Loader.getLoadingTime(),
                "ms"
            );

        }

    };

    TGRPG.Boot.Engine = Engine;

    window.addEventListener(
        "DOMContentLoaded",
        () => {

            Engine.start();

        }
    );

})(window.TGRPG);