import "./styles.css";
import { CharacterController } from "./character/character-controller.js";
import { CharacterStage3D } from "./character/character-stage-3d.js";
import { NeuralField } from "./neural/neural-field.js";
import { ChatClient } from "./chat/chat-client.js";
import { ConversationController } from "./chat/conversation-controller.js";
import { MemoryPanel } from "./memory/memory-panel.js";
import { initPortfolioSections } from "./sections/portfolio-sections.js";

const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const apiBaseUrl = configuredApiUrl || (isLocal ? "http://localhost:3001" : "");

const shell = document.querySelector(".app-shell");
const heroSection = document.getElementById("hero");
const chatInput = document.getElementById("chat-input");
const transcript = document.getElementById("transcript");

const stage3d = new CharacterStage3D({
  heroSection,
  wrap: document.getElementById("character-wrap"),
  modeBadge: document.getElementById("stage-mode-badge"),
  progressBar: document.getElementById("stage-progress-fill"),
  chatInput,
  transcript,
});

const character = new CharacterController({
  shell,
  wrap: document.getElementById("character-wrap"),
  statusLabel: document.getElementById("character-status-label"),
  stage3d,
});

const neural = new NeuralField(document.getElementById("neural-field"), heroSection);
neural.init();
character.init();

const chat = new ConversationController({
  client: new ChatClient(apiBaseUrl),
  character,
  neural,
  form: document.getElementById("chat-form"),
  input: chatInput,
  transcript,
  promptList: document.getElementById("prompt-list"),
  sendButton: document.getElementById("send-button"),
  cancelButton: document.getElementById("cancel-button"),
});
chat.init();

const memoryPanel = new MemoryPanel({
  panel: document.getElementById("memory-panel"),
  backdrop: document.getElementById("memory-backdrop"),
  title: document.getElementById("memory-title"),
  number: document.getElementById("memory-number"),
  content: document.getElementById("memory-content"),
  closeButton: document.getElementById("memory-close"),
});
memoryPanel.init();

function focusAskAssistant(prefillQuestion = "") {
  heroSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    chatInput?.focus({ preventScroll: true });
    if (prefillQuestion) {
      window.dispatchEvent(new CustomEvent("portfolio:ask", { detail: { question: prefillQuestion } }));
    }
  }, 320);
}

document.querySelectorAll("[data-nav-ask]").forEach((btn) => {
  btn.addEventListener("click", () => focusAskAssistant(""));
});

const sections = initPortfolioSections({
  onAskTrigger: (question) => focusAskAssistant(question),
});

const initialMemory = new URLSearchParams(window.location.search).get("memory");
if (["profile", "experience", "work", "recognition"].includes(initialMemory)) {
  window.setTimeout(() => memoryPanel.open(initialMemory), 480);
}

// Expose read-only stage status for QA checks without affecting runtime behavior.
window.__PORTFOLIO_STAGE__ = {
  getCharacter3DStatus: () => stage3d.getStatus(),
};

window.addEventListener("pagehide", () => {
  character.destroy();
  neural.destroy();
  sections.destroy();
});
