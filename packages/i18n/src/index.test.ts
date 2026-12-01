import { describe, expect, it } from "vitest";
import { connectorsEn } from "@pibot/plugins-contract/i18n";
import { skillsEn, teachEn, workflowsEn } from "@pibot/skills-contract/i18n";
import {
  builtinEn,
  localizedPlanStepTitle,
  piHealthEn,
  piManagerEn,
  piSettingsEn,
  teamsEn,
} from "@pibot/teams-contract/i18n";
import { videoEn } from "@pibot/videos-contract/i18n";
import { changesEn, managedResourcesEn } from "@pibot/workspaces-contract/i18n";
import { russianOverrides } from "./ru.ts";
import { credentialsEn, credentialsRu, secretEn, secretRu } from "@pibot/credentials-contract/i18n";
import { computerUseEn, computerUseRu } from "@pibot/computer-use-contract/i18n";
import { externalAgentsEn, externalAgentsRu } from "@pibot/external-agents-contract/i18n";
import { mediaEn, mediaRu } from "@pibot/images-contract/i18n";
import { officeEn, officeRu } from "@pibot/office-contract/i18n";
import { providersEn, providersRu } from "@pibot/models-contract/i18n";
import { remoteEn, remoteRu } from "@pibot/remote-contract/i18n";
import { routineProposalsEn, routineProposalsRu, routinesEn, routinesRu } from "@pibot/routines-contract/i18n";
import { connectionDrawerEn, connectionDrawerRu, connectionsEn, connectionsRu, connectorSandboxEn, connectorSandboxRu, knowledgeEn, knowledgeRu } from "@pibot/plugins-contract/i18n";
import { createTranslator, en, resolveLanguage, ru, t, zh } from "./index.ts";

function expectRussianCatalog<T extends Record<string, string>>(
  english: T,
  russian: { [K in keyof T]: string },
) {
  expect(Object.keys(russian).sort()).toEqual(Object.keys(english).sort());
  for (const key of Object.keys(english) as (keyof T)[]) {
    expect(russian[key].trim()).not.toBe("");
    expect(russian[key].match(/\{\w+\}/g)?.sort()).toEqual(
      english[key].match(/\{\w+\}/g)?.sort(),
    );
  }
}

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
    expectRussianCatalog(credentialsEn, credentialsRu);
    expectRussianCatalog(secretEn, secretRu);
  });
});

describe("computer-use Russian translations", () => {
  it("covers every computer-use string and preserves interpolation variables", () => {
    expectRussianCatalog(computerUseEn, computerUseRu);
  });
});

describe("external-agent Russian translations", () => {
  it("covers every external-agent string and preserves interpolation variables", () => {
    expectRussianCatalog(externalAgentsEn, externalAgentsRu);
  });
});

describe("media Russian translations", () => {
  it("covers every image-generation string and preserves interpolation variables", () => {
    expectRussianCatalog(mediaEn, mediaRu);
  });
});

describe("office Russian translations", () => {
  it("covers every office-document string and preserves interpolation variables", () => {
    expectRussianCatalog(officeEn, officeRu);
  });
});

describe("provider Russian translations", () => {
  it("covers every provider string and preserves interpolation variables", () => {
    expectRussianCatalog(providersEn, providersRu);
  });
});

describe("routine Russian translations", () => {
  it("covers every routine and proposal string and preserves interpolation variables", () => {
    expectRussianCatalog(routinesEn, routinesRu);
    expectRussianCatalog(routineProposalsEn, routineProposalsRu);
    for (const [key, value] of Object.entries({ ...routinesRu, ...routineProposalsRu })) {
      expect(ru[key as keyof typeof ru]).toBe(value);
    }
  });
});

describe("connection Russian translations", () => {
  it("covers connection imports and sandbox diagnostics", () => {
    expectRussianCatalog(connectionsEn, connectionsRu);
    expectRussianCatalog(connectorSandboxEn, connectorSandboxRu);
    for (const [key, value] of Object.entries({ ...connectionsRu, ...connectorSandboxRu })) {
      expect(ru[key as keyof typeof ru]).toBe(value);
    }
  });
});

describe("connection details and knowledge Russian translations", () => {
  it("covers all connection detail and knowledge source strings", () => {
    expectRussianCatalog(connectionDrawerEn, connectionDrawerRu);
    expectRussianCatalog(knowledgeEn, knowledgeRu);
    for (const [key, value] of Object.entries({ ...connectionDrawerRu, ...knowledgeRu })) {
      expect(ru[key as keyof typeof ru]).toBe(value);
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

describe("explicit Russian catalog coverage", () => {
  const catalogs = {
    connectors: connectorsEn,
    skills: skillsEn,
    teach: teachEn,
    workflows: workflowsEn,
    builtin: builtinEn,
    piHealth: piHealthEn,
    piManager: piManagerEn,
    piSettings: piSettingsEn,
    teams: teamsEn,
    video: videoEn,
    changes: changesEn,
    managedResources: managedResourcesEn,
  };

  for (const [section, catalog] of Object.entries(catalogs)) {
    it(`covers ${section} without falling back to English`, () => {
      for (const [key, english] of Object.entries(catalog)) {
        const translation = ru[key as keyof typeof ru];
        expect(Object.hasOwn(russianOverrides, key), key).toBe(true);
        expect(translation.trim(), key).not.toBe("");
        expect(translation.match(/\{\w+\}/g)?.sort(), key).toEqual(
          english.match(/\{\w+\}/g)?.sort(),
        );
      }
    });
  }

  it("localizes built-in plan step titles in Russian", () => {
    expect(localizedPlanStepTitle(undefined, "ru")).toBe("Шаг без названия");
    expect(localizedPlanStepTitle("Repair failed checks", "ru")).toBe("Исправить ошибки проверок");
    expect(localizedPlanStepTitle("Recheck the repair", "ru")).toBe("Повторно проверить исправления");
    expect(localizedPlanStepTitle("Custom step", "ru")).toBe("Custom step");
    expect(localizedPlanStepTitle("Исправить ошибки проверок", "en")).toBe("Repair failed checks");
  });
});
