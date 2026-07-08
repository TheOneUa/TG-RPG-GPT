/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Boot Loader
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    const Loader = {

        loaded: new Set(),

        stats: {
            total: 0,
            current: 0,
            started: 0
        },

        /**
         * Полная загрузка Manifest
         */
        async load(manifest) {

            this.reset();

            this.stats.started = performance.now();

            // Пока считаем только JS.
            // Позже сюда добавятся изображения, звуки и json.

            this.stats.total =
                manifest.scripts.length;

            // Будущие этапы
            // await this.loadImages(manifest.preload.images);
            // await this.loadSounds(manifest.preload.sounds);
            // await this.loadJson(manifest.preload.json);

            await this.loadScripts(
                manifest.scripts
            );

        },

        /**
         * Последовательная загрузка JS
         */
        async loadScripts(files) {

            for (const file of files) {

                await this.loadScript(file);

                this.stats.current++;

                this.updateProgress();

            }

        },

        /**
         * Загрузка одного JS
         */
        loadScript(file) {

            return new Promise((resolve, reject) => {

                if (this.loaded.has(file)) {

                    resolve();
                    return;

                }

                const script =
                    document.createElement("script");

                script.src = file;

                script.async = false;
                script.defer = false;

                script.onload = () => {

                    this.loaded.add(file);

                    resolve();

                };

                script.onerror = () => {

                    reject(
                        new Error(
                            "Cannot load " + file
                        )
                    );

                };

                document.head.appendChild(script);

            });

        },

        /**
         * Будущая загрузка изображений
         */
        async loadImages(images) {

            return;

        },

        /**
         * Будущая загрузка звуков
         */
        async loadSounds(sounds) {

            return;

        },

        /**
         * Будущая загрузка JSON
         */
        async loadJson(json) {

            return;

        },

        /**
         * Сброс статистики
         */
        reset() {

            this.stats.total = 0;
            this.stats.current = 0;
            this.stats.started = 0;

        },

        /**
         * Процент загрузки
         */
        getPercent() {

            if (this.stats.total === 0)
                return 0;

            return Math.round(

                this.stats.current *
                100 /
                this.stats.total

            );

        },

        /**
         * Splash Progress
         */
        updateProgress() {

            const bar =
                document.getElementById(
                    "splash-progress-bar"
                );

            if (!bar)
                return;

            bar.style.width =
                this.getPercent() + "%";

        },

        /**
         * Время загрузки
         */
        getLoadingTime() {

            return Math.round(

                performance.now() -
                this.stats.started

            );

        }

    };

    TGRPG.Boot.Loader = Loader;

})(window.TGRPG);