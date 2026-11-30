import { describe, expect, it } from "vitest";
import { credentialsEn, credentialsRu, secretEn, secretRu } from "@pibot/credentials-contract/i18n";
import { computerUseEn, computerUseRu } from "@pibot/computer-use-contract/i18n";
import { providersEn, providersRu } from "@pibot/models-contract/i18n";
import { remoteEn, remoteRu } from "@pibot/remote-contract/i18n";
import { createTranslator, en, resolveLanguage, ru, t, zh } from "./index.ts";

describe("remote Russian translations", () => {
  it("covers every remote interface key and preserves interpolation variables", () => {
    expect(Object.keys(remoteRu).sort()).toEqual(Object.keys(remoteEn).sort());
    for (const key of Object.keys(remoteEn) as (keyof typeof remoteEn)[]) {
      expect(remoteRu[key].trim()).not.toBe("");
      expect(remoteRu[key]).not.toBe(remoteEn[key]);
      expect(remoteRu[key].match(/\{\w+\}/g)?.sort()).toEqual(
        remoteEn[key].match(/\{\w+\}/g)?.sort(),
      );
    }
  });
});

describe("credentials Russian translations", () => {
  it("covers every credential and access-token string and preserves interpolation variables", () => {
    for (const [english, russian] of [[credentialsEn, credentialsRu], [secretEn, secretRu]] as const) {
      expect(Object.keys(russian).sort()).toEqual(Object.keys(english).sort());
      for (const key of Object.keys(english) as (keyof typeof english)[]) {
        expect(russian[key].trim()).not.toBe("");
        expect(russian[key].match(/\{\w+\}/g)?.sort()).toEqual(
          english[key].match(/\{\w+\}/g)?.sort(),
        );
      }
    }
  });
});

describe("computer-use Russian translations", () => {
  it("covers every computer-use string and preserves interpolation variables", () => {
    expect(Object.keys(computerUseRu).sort()).toEqual(Object.keys(computerUseEn).sort());
    for (const key of Object.keys(computerUseEn) as (keyof typeof computerUseEn)[]) {
      expect(computerUseRu[key].trim()).not.toBe("");
      expect(computerUseRu[key].match(/\{\w+\}/g)?.sort()).toEqual(
        computerUseEn[key].match(/\{\w+\}/g)?.sort(),
      );
    }
  });
});

describe("provider Russian translations", () => {
  it("covers every provider string and preserves interpolation variables", () => {
    expect(Object.keys(providersRu).sort()).toEqual(Object.keys(providersEn).sort());
    for (const key of Object.keys(providersEn) as (keyof typeof providersEn)[]) {
      expect(providersRu[key].trim()).not.toBe("");
      expect(providersRu[key].match(/\\{\\w+\\}/g)?.sort()).toEqual(
        providersEn[key].match(/\\{\\w+\\}/g)?.sort(),
      );
    }
  });
});

describe("translations", () => {
  it("has exactly the same keys, nonempty text, and interpolation names", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort());
    expect(Object.keys(ru).sort()).toEqual(Object.keys(zh).sort());
    for (const key of Object.keys(zh) as (keyof typeof zh)[]) {
      expect(zh[key].trim()).not.toBe("");
      expect(en[key].trim()).not.toBe("");
      expect(ru[key].trim()).not.toBe("");
      expect(en[key].match(/\{\w+\}/g)?.sort()).toEqual(zh[key].match(/\{\w+\}/g)?.sort());
      expect(ru[key].match(/\{\w+\}/g)?.sort()).toEqual(zh[key].match(/\{\w+\}/g)?.sort());
    }
  });

  it.each([
    ["system", "zh-CN", "zh"],
    ["system", "zh-Hant-TW", "zh"],
    ["system", "ZH_hk", "zh"],
    ["system", "ru-RU", "ru"],
    ["system", "RU", "ru"],
    ["system", "en-US", "en"],
    ["system", "ja-JP", "en"],
    ["system", "", "en"],
    ["zh", "en-US", "zh"],
    ["en", "zh-CN", "en"],
    ["ru", "en-US", "ru"],
  ] as const)("resolves %s with %s to %s", (setting, locale, expected) => {
    expect(resolveLanguage(setting, locale)).toBe(expected);
  });

  it("binds a language without changing another caller", () => {
    const chinese = createTranslator("zh");
    const english = createTranslator("en");
    const russian = createTranslator("ru");
    expect(chinese("tray.quit")).toBe("退出");
    expect(chinese("language.ru")).toBe("Русский");
    expect(english("tray.quit")).toBe("Quit");
    expect(russian("tray.quit")).toBe("Выйти");
    expect(russian("language.ru")).toBe("Русский");
    expect(russian("remote.title")).toBe("Устройства");
    expect(russian("remote.runnerControl.title")).toBe(
      "Разрешить этому телефону управлять исполнителями, когда компьютер не в сети",
    );
    expect(chinese("welcome.progress", { step: 0, total: 5 })).toBe("第 0 步，共 5 步");
    expect(t("welcome.progress", { step: 2, total: 5 })).toBe("Step 2 of 5");
    expect(russian("welcome.progress", { step: 2, total: 5 })).toBe("Шаг 2 из 5");
  });

  it("preserves missing placeholders and inserts values as plain text", () => {
    expect(t("models.testFailed")).toBe("Connection failed: {reason}");
    expect(t("models.testFailed", { reason: "$& {count} <script>" })).toBe(
      "Connection failed: $& {count} <script>",
    );
  });
});
