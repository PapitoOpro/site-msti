import { expect, test } from "@playwright/test";
import { imageOf, isAllowedImageUrl, missingCodes, pickSelected, shortcodeFromUrl, type InstagramMedia } from "../src/lib/instagram-media";

// Funções puras: rodam uma vez só, sem navegador.
test.beforeEach(({}, testInfo) => test.skip(testInfo.project.name !== "desktop"));

const IMG = "https://scontent-gru1-1.cdninstagram.com/v/t51/foto.jpg?stp=dst&oh=abc";

function media(overrides: Partial<InstagramMedia> & { permalink: string }): InstagramMedia {
  return { id: "1", media_type: "IMAGE", media_url: IMG, ...overrides };
}

test("extrai o código do link do post", () => {
  expect(shortcodeFromUrl("https://www.instagram.com/p/C1a2B3c-_d/")).toBe("C1a2B3c-_d");
  expect(shortcodeFromUrl("https://instagram.com/reel/XyZ123/?igsh=abc")).toBe("XyZ123");
  expect(shortcodeFromUrl("https://www.instagram.com/msti.automacao/p/AbC987/")).toBe("AbC987");
  expect(shortcodeFromUrl("https://example.com/p/AbC987/")).toBeNull();
  expect(shortcodeFromUrl("não é link")).toBeNull();
});

test("aceita só imagens https dos servidores do Instagram", () => {
  expect(isAllowedImageUrl(IMG)).toBe(true);
  expect(isAllowedImageUrl("https://video.xx.fbcdn.net/capa.jpg")).toBe(true);
  expect(isAllowedImageUrl("http://scontent.cdninstagram.com/foto.jpg")).toBe(false);
  expect(isAllowedImageUrl("https://cdninstagram.com.evil.io/foto.jpg")).toBe(false);
});

test("vídeo usa a capa; sem imagem válida fica de fora", () => {
  expect(imageOf(media({ permalink: "x", media_type: "VIDEO", media_url: "https://v.mp4", thumbnail_url: IMG }))).toBe(IMG);
  expect(imageOf(media({ permalink: "x", media_url: "https://outro.site/foto.jpg" }))).toBeNull();
});

test("mantém a ordem da seleção e ignora o que não achou", () => {
  const items = [
    media({ id: "1", permalink: "https://www.instagram.com/p/AAA/" }),
    media({ id: "2", permalink: "https://www.instagram.com/p/BBB/" }),
  ];
  const selection = [
    { url: "https://www.instagram.com/p/BBB/?img_index=1", alt: "Equipe na loja" },
    { url: "https://www.instagram.com/p/ZZZ/", alt: "Post antigo" },
    { url: "https://instagram.com/p/AAA", alt: "Balcão montado" },
  ];

  expect(pickSelected(items, selection)).toEqual([
    { image: IMG, alt: "Equipe na loja", href: "https://www.instagram.com/p/BBB/" },
    { image: IMG, alt: "Balcão montado", href: "https://www.instagram.com/p/AAA/" },
  ]);
  expect(missingCodes(items, selection)).toEqual(["ZZZ"]);
});
