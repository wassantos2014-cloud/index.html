const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Text,
		C3.Plugins.Button,
		C3.Plugins.Touch,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Plugins.System.Cnds.Compare,
		C3.Plugins.System.Acts.SetBoolVar,
		C3.Plugins.Touch.Cnds.OnTouchStart,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Behaviors.Platform.Acts.SetDefaultControls,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.Plugins.System.Acts.GoToLayout
	];
};
self.C3_JsPropNameTable = [
	{PainelHistoria: 0},
	{TexIntro: 0},
	{Iniciar: 0},
	{CoqueInicio: 0},
	{Toque: 0},
	{Fundo1: 0},
	{Fundo2: 0},
	{Fundo3: 0},
	{Fundo4: 0},
	{Sólido: 0},
	{Chão: 0},
	{Plataforma: 0},
	{CentrarEm: 0},
	{Thiniá: 0},
	{Chão2: 0},
	{SetaDireita: 0},
	{SetaEsquerda: 0},
	{SetaPulo: 0},
	{BotoesJaApareceram: 0}
];

self.InstanceType = {
	PainelHistoria: class extends self.ISpriteInstance {},
	TexIntro: class extends self.ITextInstance {},
	Iniciar: class extends self.IButtonInstance {},
	CoqueInicio: class extends self.ISpriteInstance {},
	Toque: class extends self.IInstance {},
	Fundo1: class extends self.ISpriteInstance {},
	Fundo2: class extends self.ISpriteInstance {},
	Fundo3: class extends self.ISpriteInstance {},
	Fundo4: class extends self.ISpriteInstance {},
	Chão: class extends self.ITiledBackgroundInstance {},
	Thiniá: class extends self.ISpriteInstance {},
	Chão2: class extends self.ISpriteInstance {},
	SetaDireita: class extends self.ISpriteInstance {},
	SetaEsquerda: class extends self.ISpriteInstance {},
	SetaPulo: class extends self.ISpriteInstance {}
}