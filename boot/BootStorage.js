/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Boot Storage
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    const PREFIX = "tgrpg.boot.";

    TGRPG.Boot.Storage = {

        defaults: {

            engine: TGRPG.Config.defaultEngine,

            developerMode: TGRPG.Config.developerMode

        },

        /**
         * Инициализация
         */
        initialize() {

            for (const key in this.defaults) {

                if (!this.exists(key)) {

                    this.set(key, this.defaults[key]);

                }

            }

        },

        /**
         * Проверка существования
         */
        exists(key) {

            return localStorage.getItem(PREFIX + key) !== null;

        },

        /**
         * Получить значение
         */
        get(key, defaultValue = null) {

            const value = localStorage.getItem(PREFIX + key);

            if (value === null)
                return defaultValue;

            try {

                return JSON.parse(value);

            }
            catch {

                return value;

            }

        },

        /**
         * Записать значение
         */
        set(key, value) {

            localStorage.setItem(

                PREFIX + key,

                JSON.stringify(value)

            );

            return value;

        },

        /**
         * Удалить параметр
         */
        remove(key) {

            localStorage.removeItem(PREFIX + key);

        },

        /**
         * Полная очистка Boot
         */
        clear() {

            Object.keys(localStorage).forEach(key => {

                if (key.startsWith(PREFIX)) {

                    localStorage.removeItem(key);

                }

            });

            this.initialize();

        },

        /**
         * Engine
         */
        getEngine() {

            return this.get(

                "engine",

                this.defaults.engine

            );

        },

        setEngine(engine) {

            this.set(

                "engine",

                engine

            );

        },

        /**
         * Developer Mode
         */
        developerMode() {

            return this.get(

                "developerMode",

                this.defaults.developerMode

            );

        },

        setDeveloperMode(state) {

            this.set(

                "developerMode",

                !!state

            );

        }

    };

    TGRPG.Boot.Storage.initialize();

})(window.TGRPG);