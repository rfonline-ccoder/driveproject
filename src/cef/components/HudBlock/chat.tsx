import "./chat.less";
import React, { Component, createRef } from "react";
import { StorageAlertData } from '../../stores/AlertsStore';
const svgs = Object.fromEntries(
	Object.entries(import.meta.glob("./images/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";
import { CEF } from "../../modules/CEF";
import { alertsEnable } from "../App";
import ChatSend from "./images/svg/ChatSend";
import { LangString } from "../../modules/lang";

// Расширяем глобальный интерфейс Window
declare global {
	interface Window {
		chatAPI: {
			push: (message: string) => void;
			clear: () => void;
			activate: (state: boolean) => void;
			show: (state: boolean) => void;
		};
	}
}

export class HudChatClass extends Component<
	{
		alertsData: StorageAlertData;
	},
	{
		inpubg?: boolean;
		input: string;
		history: string[];
		historyIndex: number;
		messages: [string, string, string, string][];
		currentTime: string;
		active: boolean;
		enable: boolean;
		show: boolean;
		showHud: boolean;
		fullshowtimer: number;
	}
> {
	ev: CustomEventHandler;
	ev2: CustomEventHandler;
	ev3: CustomEventHandler;
	commands: [string, string, string, string][] = [
		// '/me ', '/do ', '/try '
		["me", "/me", LangString("CHAT_COMMAND_ME_DESC"), "Message"],
		["do", "/do", LangString("CHAT_COMMAND_DO_DESC"), "Message"],
		["try", "/try", LangString("CHAT_COMMAND_TRY_DESC"), "Message"],
		["b", LangString("CHAT_COMMAND_B_NAME"), LangString("CHAT_COMMAND_B_DESC"), "Message"],
	];
	messagesBlock: React.RefObject<HTMLDivElement>;
	int: any;
	constructor(props: any) {
		super(props);

		this.state = {
			fullshowtimer: 0,
			input: "",
			messages: [],
			history: [],
			historyIndex: 0,
			currentTime: "00:00",
			active: false,
			show: true,
			showHud: false,
			enable: true,
		};

		CustomEvent.register("cef:hud:showHud", (show: boolean) => {
			this.setState({ showHud: show }, () => {
				if (show && this.messagesBlock && this.messagesBlock.current)
					this.messagesBlock.current.scrollTo({
						top: this.messagesBlock.current.scrollHeight,
					});
			});
		});

		// CustomEvent.register('alerts:enable', (alertsData: StorageAlertData) => {
		//     this.setState({alertsData});
		// })

		this.messagesBlock = createRef();

		if (!window.chatAPI) {
			Object.defineProperty(window, "chatAPI", {
				writable: true,
			});
			window.chatAPI = {};
		}
		CustomEvent.register("outputChatBox", (text: string) => {
			window.chatAPI.push(text);
		});
		CustomEvent.register(
			"hud:data",
			(
				date: string,
				time1: string,
				time2: string,
				online: number,
				isAdmin: boolean,
			) => {
				this.setState({ currentTime: time1 });
			},
		);

		CustomEvent.register("alerts:enable", (alerts: StorageAlertData) => {
			this.setState({ enable: alerts.enableChat });
		});

		setInterval(() => {
			if (!this.state.fullshowtimer) return;
			this.setState({ fullshowtimer: this.state.fullshowtimer - 1 });
		}, 1000);

		window.chatAPI.push = this.insertMessage.bind(this);
		window.chatAPI.clear = this.clearChat.bind(this);
		window.chatAPI.show = this.showChat.bind(this);
		window.chatAPI.activate = this.activeInput.bind(this);
		window.chatAPI.send = this.sendMessage.bind(this);
		window.chatAPI.value = this.valueInput.bind(this);
		if (CEF.test) {
			let q = 0;
			this.int = setInterval(() => {
				q++;
				this.insertMessage(
					"Случайное сообщение которое СлучайноесообщениекотороеСлучайноесообщениекотороеСлучайноесообщениекотороСлучайноесообщениекоторое  " +
						q,
					"Дядя Петя",
				);
			}, 300);
		}

		CustomEvent.register("cef:chat:message", (message: string) => {
			this.insertMessage(message);
		});

		CustomEvent.register("hud:pubg", () => {
			this.setState({ inpubg: true });
		});
		CustomEvent.register("hud:pubghide", () => {
			this.setState({ inpubg: false });
		});
	}
	valueInput(input: string) {
		this.setState({
			input,
		});
	}
	clearChat() {
		this.setState({ messages: [] });
	}
	showChat(show: boolean) {
		this.setState({ show });
	}

	sendMessage() {
		let value = this.state.input;
		value = value.trim();
		if (value.length >= 350) return;
		if (value.length > 0) {
			// this.addHistoryMessage(value);
			if (value[0] === "/") {
				value = value.substr(1);
				if (value.length > 0) {
					let args = value.split(" ");
					if (args.length >= 1) {
						CEF.triggerChatCommand(...args);
					}
					this.setState({ history: ["/" + value, ...this.state.history] });
				}
			} else {
				mp.trigger("chatMessage", value);
				this.setState({ history: [value, ...this.state.history] });
			}
		}
		this.valueInput("");
	}

	activeInput(active: boolean) {
		mp.trigger("setChatActiveInput", active ? true : false);
		mp.trigger("cef:setCursor", active);
		if (this.state.active !== active) {
			mp.invoke("focus", active);
		}
		// this.props.setChatActive(active);
		this.setState({
			active,
		});
	}
	insertMessage(text: string, who?: string) {
		let messages = [...this.state.messages];
		const needScrool =
			this.messagesBlock &&
			this.messagesBlock.current &&
			this.messagesBlock.current.scrollHeight ==
				this.messagesBlock.current.scrollTop +
					this.messagesBlock.current.clientHeight;
		let tag = "IC"; // Todo
		messages.push([this.state.currentTime, who, text, tag]);
		this.setState({ messages, fullshowtimer: 20 }, () => {
			if (needScrool)
				this.messagesBlock.current.scrollTo({
					top: this.messagesBlock.current.scrollHeight,
				});
		});
	}

	handleKeyDown(event: any) {
		if (!this.state.showHud) return;
		if (
			CEF.gui.currentGui &&
			CEF.gui.currentGui != ("hud" as any) &&
			CEF.gui.currentGui != "init"
		)
			return;
		if (
			!CEF.focusInput &&
			!this.state.active &&
			this.state.showHud &&
			event.keyCode == 84
		) {
			event.preventDefault();
			this.activeInput(true);
			return;
		}
		if (!this.state.active) return;
		if ([27].includes(event.keyCode) && this.state.active) {
			event.preventDefault();
			this.valueInput("");
			this.activeInput(false);
		}
		if ([13].includes(event.keyCode) && this.state.active) {
			event.preventDefault();
			this.sendMessage();
			this.activeInput(false);
		}
	}

	componentDidMount() {
		document.addEventListener("keydown", (ev) => {
			this.handleKeyDown(ev);
		});
	}
	componentWillUnmount() {
		document.removeEventListener("keydown", (ev) => {
			this.handleKeyDown(ev);
		});
		if (this.int) clearInterval(this.int);
	}

	get currentCommand() {
		return this.getStringCommand(this.state.input);
	}
	getStringCommand(str: string) {
		if (!str) return null;
		let com: string = null;
		this.commands.map((data) => {
			if (str.indexOf("/" + data[0] + " ") === 0) {
				com = data[0];
			}
		});
		return com;
	}
	formatMessage(str: string, tag?: string) {
		str = unescape(str);
		str = str.replace(/\n/g, " ");
		
		// Обрабатываем цветовые коды согласно RageMP стандартам
		let textResult = str;

		// Карта стандартных цветов RageMP
		const rageColorMap: { [key: string]: string } = {
			'!{white}': '#FFFFFF',
			'!{red}': '#FF0000', 
			'!{green}': '#00FF00',
			'!{blue}': '#0000FF',
			'!{yellow}': '#FFFF00',
			'!{purple}': '#FF00FF',
			'!{cyan}': '#00FFFF',
			'!{orange}': '#FFA500',
			'!{grey}': '#808080',
			'!{gray}': '#808080',
			'!{black}': '#000000'
		};
		
		// Применяем предустановленные цвета RageMP
		for (const [colorName, colorValue] of Object.entries(rageColorMap)) {
			const regex = new RegExp(colorName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
			textResult = textResult.replace(regex, `<span style="color: ${colorValue}">`);
		}
		
		// Обрабатываем коды с решеткой !{#RRGGBB}
		textResult = textResult.replace(/!\{#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})\}/gi, (match, color) => {
			return `<span style="color: #${color}">`;
		});
		
		// Затем обрабатываем коды без решетки !{RRGGBB}
		textResult = textResult.replace(/!\{([a-fA-F0-9]{6}|[a-fA-F0-9]{3})\}/gi, (match, color) => {
			return `<span style="color: #${color}">`;
		});

		// Теперь экранируем HTML символы, но сохраняем наши span теги
		const entityMap: { [x: string]: string } = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			'"': "&quot;",
			"'": "&#39;",
		};

		// Временно заменяем наши span теги на плейсхолдеры
		const spanOpenRegex = /<span style="color: #?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})">/gi;
		const spanCloseRegex = /<\/span>/gi;
		
		let spanPlaceholders: string[] = [];
		let placeholderIndex = 0;
		
		// Заменяем открывающие теги
		textResult = textResult.replace(spanOpenRegex, (match) => {
			const placeholder = `__SPAN_OPEN_${placeholderIndex}__`;
			spanPlaceholders[placeholderIndex] = match;
			placeholderIndex++;
			return placeholder;
		});
		
		// Заменяем закрывающие теги
		textResult = textResult.replace(spanCloseRegex, (match) => {
			const placeholder = `__SPAN_CLOSE_${placeholderIndex}__`;
			spanPlaceholders[placeholderIndex] = match;
			placeholderIndex++;
			return placeholder;
		});

		// Экранируем HTML символы
		textResult = String(textResult).replace(/[&<>"']/g, (s) => {
			return entityMap[s] || s;
		});

		// Возвращаем span теги обратно
		for (let i = 0; i < spanPlaceholders.length; i++) {
			textResult = textResult.replace(`__SPAN_OPEN_${i}__`, spanPlaceholders[i]);
			textResult = textResult.replace(`__SPAN_CLOSE_${i}__`, spanPlaceholders[i]);
		}

		// Фильтруем недопустимые символы (с поддержкой кириллицы)
		textResult = textResult.replace(/[^\w\sа-яё А-ЯЁáéíóúüñÁÉÍÓÚÜÑäöüÄÖÜąęćźżłóĄĘĆŹŻŁÓŚńŃśČčĆćŽžĐđŠš가-힣\!\@\#\$\%\^\&\*\(\)\{\}\,\.\_\+\№\;\:\?\\\<\>\`\-\¡\´\=\"\'\:\;]/gi, " ");

		// Добавляем тег сообщения, если он есть
		if (tag) {
			const timestampMatch = textResult.match(/^\[\d{2}:\d{2}:\d{2}\]/);
			if (timestampMatch) {
				const timestamp = timestampMatch[0];
				textResult = textResult.replace(
					timestamp,
					`${timestamp} <div class="hud-chat-history-item-message-tag hud-chat-history-item-message-tag-${tag}">${tag}</div>`
				);
			}
		}

		return textResult;
	}
	get currentCommandDesc() {
		if (!this.state.input) return LangString("CHAT_PLACEHOLDER_DEFAULT");
		let com: string = LangString("CHAT_PLACEHOLDER_DEFAULT");
		this.commands.map((data) => {
			if (this.state.input.indexOf("/" + data[0] + " ") === 0) {
				com = data[2];
			}
		});
		return com;
	}
	clearCommand(callBack?: (str?: string) => void) {
		let str = this.state.input;
		this.commands.map((data) => {
			if (str.indexOf("/" + data[0] + " ") === 0) {
				str = str.replace("/" + data[0] + " ", "");
			}
		});
		this.setState({ input: str }, () => {
			if (callBack) callBack(str);
		});
	}
	setCommand(command: string) {
		this.clearCommand((res) => {
			this.setState({ input: `/${command} ${res}` });
		});
	}

	render() {
		if (!this.state.show) return <></>;
		if (!this.state.showHud) return <></>;
		if (!this.state.enable) return <></>;
		return (
			<div
				className={"hud-chat " + (this.state.inpubg ? "battle-royal" : "")}
				style={{
					opacity:
						this.state.fullshowtimer ||
						this.state.active ||
						!this.props.alertsData ||
						!this.props.alertsData.opacityChat
							? 1
							: 0.1,
				}}
				tabIndex={-1}
			>
				<div
					className="hud-chat-history-wrap"
					ref={this.messagesBlock}
					tabIndex={-1}
				>
					{this.state.messages.map((message, id) => {
						return (
							<div className="hud-chat-history-item" key={`message_chat_${id}`}>
								{/* <p className="time">{message[0] || ""}</p> */}
								<div className="hud-chat-history-item-name">
									{message[1] ? `${message[1]}:` : ""}
								</div>
								<div
									className="hud-chat-history-item-message"
									dangerouslySetInnerHTML={{
										__html: this.formatMessage(message[2], message[3]),
									}}
								/>
							</div>
						);
					})}
				</div>
				{this.state.active ? (
					<>
						<div className="hud-write-message">
							<input
								type="text"
								placeholder={this.currentCommandDesc + " . . ."}
								value={this.state.input}
								onChange={(e) => {
									e.preventDefault();
									this.setState({
										input: e.currentTarget.value,
										historyIndex: -1,
									});
								}}
								onKeyDown={(e) => {
									if (e.keyCode !== 38 && e.keyCode !== 40) return;
									const target =
										e.keyCode === 38
											? this.state.historyIndex + 1
											: this.state.historyIndex - 1;
									if (!this.state.history[target]) return;
									this.setState({
										input: this.state.history[target],
										historyIndex: target,
									});
									e.preventDefault();
								}}
								ref={(input) => {
									if (input) {
										input.focus();
									}
								}}
							/>
							<button
								onClick={(e) => {
									e.preventDefault();
									this.sendMessage();
								}}
							>
								<ChatSend />
							</button>
						</div>
					</>
				) : (
					<></>
				)}
			</div>
		);
	}
}
