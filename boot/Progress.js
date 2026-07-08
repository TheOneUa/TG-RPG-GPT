/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Progress Manager
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    TGRPG.Boot.Progress = {

        /**
         * Получить список модулей
         */
        getModules() {

            return TGRPG.Config.modules;

        },

        /**
         * Проверка существования модуля
         */
        exists(moduleName) {

            return Object.prototype.hasOwnProperty.call(
                TGRPG.Config.modules,
                moduleName
            );

        },

        /**
         * Сделать модуль готовым
         */
        complete(moduleName) {

            if (!this.exists(moduleName))
                return false;

            TGRPG.Config.modules[moduleName] = true;

            return true;

        },

        /**
         * Вернуть модуль в разработку
         */
        reset(moduleName) {

            if (!this.exists(moduleName))
                return false;

            TGRPG.Config.modules[moduleName] = false;

            return true;

        },

        /**
         * Проверить готовность
         */
        isReady(moduleName) {

            if (!this.exists(moduleName))
                return false;

            return TGRPG.Config.modules[moduleName];

        },

        /**
         * Готовые модули
         */
        completed() {

            return Object.values(TGRPG.Config.modules)
                .filter(Boolean)
                .length;

        },

        /**
         * Всего модулей
         */
        total() {

            return Object.keys(TGRPG.Config.modules).length;

        },

        /**
         * Процент готовности
         */
        percent() {

            const total = this.total();

            if (total === 0)
                return 0;

            return Math.round(
                this.completed() * 100 / total
            );

        },

        /**
         * Информация
         */
        info() {

            return {

                version: TGRPG.Version.getFullVersion(),

                build: TGRPG.Version.build,

                stage: TGRPG.Version.stage,

                completed: this.completed(),

                total: this.total(),

                percent: this.percent()

            };

        }

    };

})(window.TGRPG);