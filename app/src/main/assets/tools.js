document.head.insertAdjacentHTML('beforeend',`<style>
nav{flex-wrap:wrap;gap:16px}nav button{font-size:15px}#sample{position:absolute;max-width:95%;text-align:center;display:grid;place-items:center;gap:10px}#sample strong{font-size:22px;overflow-wrap:anywhere}#sample button{width:100%;color:white;border:none}.uiBox{background:#161622;padding:18px;border-radius:16px;width:280px}.fx{position:absolute;width:8px;height:8px;background:var(--tint);animation:rise var(--speed) infinite linear;animation-delay:var(--delay);box-shadow:0 0 9px var(--tint)}
@keyframes rise{from{transform:translate(0,50px)}to{transform:translate(var(--x),-85px) scale(.2);opacity:0}}
@media(max-width:930px){nav{display:grid;grid-template-columns:repeat(3,1fr);gap:0}nav button{font-size:14px;padding:12px 0}#preview .stage{height:228px}}
@media(prefers-reduced-motion:reduce){.fx{animation-play-state:paused}}
</style>`)
paths.push(paths[5],'M3 4h18v16H3z M3 10h18 M10 10v10','M10 2l2.5 7L20 12l-7.5 2.5L10 22l-2.5-7.5L1 12l6.5-3z M19 2v6m-3-3h6')
names.push('Scripts','Interfaces','Efeitos')
titles.push('Gerador de scripts','Criador de interfaces','Gerador de efeitos')
subs.push('Escolha uma mecânica e ajuste os valores do jogo.','Monte um menu, uma vitrine ou uma barra de vida.','Simule partículas e iluminação. A aparência no Roblox pode variar.')
cache.push({},{},{})
for(let i=3;i<6;i++)$('nav').insertAdjacentHTML('beforeend','<button onclick="openTool('+i+')">'+icon(i+6)+names[i]+'</button>')
const modes=[['Corrida','Checkpoint','Moeda','Teletransporte'],['Menu','Loja','Barra de vida'],['Faíscas','Aura','Iluminação']]
const inside='Adicione um Script dentro de uma Part ancorada no Workspace. ',localHelp='Cole em um LocalScript em StarterPlayer → StarterPlayerScripts. '
const guides=[[localHelp+'Teste com Shift, botão X do controle ou pelo botão Correr na tela. Use a velocidade padrão de caminhada do seu jogo.',inside+'Ao tocar a peça, o jogador marca o ponto de retorno. O último ponto vale até sair do servidor. Use uma peça baixa e deixe espaço livre acima.',inside+'Use uma peça sem filhos, com CanTouch ligado. A moeda reaparece para todos. O saldo Moedas dura uma sessão.',inside+'Crie outra Part no Workspace chamada Destino. Deixe espaço livre acima dela.'],[localHelp+'Jogar fecha o menu. Edite o evento do botão para iniciar sua partida.',localHelp+'A loja é uma vitrine. O botão muda para “Em breve”. A cobrança e a entrega do item precisam de um sistema no servidor.',localHelp+'A prévia usa a porcentagem escolhida. No jogo a barra segue a vida real do personagem.'],[inside+'Use uma peça pequena para concentrar as faíscas.',inside+'A aura nasce no centro da peça.',inside+'A luz aparece melhor perto de superfícies em um ambiente escuro.']]
function extra(i,reset=false){
tab=i
if(reset)cache[i]={}
let a=i-3,m=cache[i].mode||0
document.querySelectorAll('nav button').forEach((b,j)=>{b.className=i===j?'active':'';b.setAttribute('aria-pressed',i===j)})
$('h1').textContent=titles[i];$('#sub').textContent=subs[i]
let option='<label>Modelo<select id="mode">'+modes[a].map((s,j)=>'<option value="'+j+'">'+s+'</option>').join('')+'</select></label>'
let field=(t,v)=>'<label>'+t+'<input id="caption" maxlength="18" value="'+v+'"></label>'
let forms=[[range('amount','Velocidade',28,17,60),range('amount','Altura do retorno',4,3,15),range('amount','Valor da moeda',10,1,100)+range('wait','Reaparecer após',5,1,60),range('amount','Altura de chegada',5,3,15)],
[field('Título','Meu jogo')+field('Botão','Jogar').replace('caption','cta'),field('Produto','Espada')+range('amount','Preço',50,1,500),range('amount','Vida na prévia',75,0,100)],
[0,1,2].map(j=>j===2?range('amount','Intensidade',4,1,10)+range('reach','Alcance',18,5,60):range('amount','Partículas por segundo',28,5,80)+range('speed','Velocidade',5,1,12))]
help[i]=guides[a][m]
$('#work').innerHTML='<div class="grid"><section>'+head(3,'Configuração','<button class="plain" onclick="openTool(tab,true)">'+icon(7)+'Redefinir</button>')+'<div class="pad">'+option+forms[a][m]+(a?picker:'')+'<div class="error" role="alert"></div></div></section><div class="results"><section id="preview">'+head(4,a?'Prévia':'Como instalar','<small>'+modes[a][m]+'</small>')+(a?'<div class="stage"><canvas></canvas><div id="sample"></div></div>':'<div class="pad" style="line-height:1.6"></div>')+'</section><section>'+head(5,'Código Luau','<button class="primary compact" id="copy">'+icon(6)+'Copiar</button>')+'<pre></pre></section></div></div>'
if(a)landscape()
else $('#preview .pad').textContent=help[i]
document.querySelectorAll('.pad input,.pad select').forEach(e=>{e.value=cache[i][e.id]??e.value;e.oninput=()=>{if(e.id==='mode'){cache[i]={mode:e.value};extra(i)}else renderExtra(e.id)}})
$('#copy').onclick=copyCode
renderExtra()
}
const baseUpdate=update
update=function(id){if(tab<3)return baseUpdate(id);renderExtra(id)}
function renderExtra(id){
let i=tab,m=+val('mode'),a=+$('#amount')?.value,cap=$('#caption')?.value,cta=$('#cta')?.value,s=$('#sample'),hex=''
document.querySelectorAll('input[type=range]').forEach(e=>$('#o'+e.id).textContent=e.value+({wait:' s',amount:i===4&&m===2?'%':''}[e.id]||''))
if(i>3){
if(id==='color')$('#hex').value=val('color').toUpperCase()
hex=val('hex').replace(/^#/,'').toUpperCase()
}
let invalid=i>3&&!/^[A-F0-9]{6}$/.test(hex)||[cap,cta].some(x=>x!==undefined&&!x.trim())
$('.error').textContent=invalid?'Preencha os textos e use uma cor HEX de 6 dígitos.':''
$('#copy').disabled=invalid
if(invalid){$('pre').textContent='Revise a configuração.';return}
if(i>3){
$('#color').value='#'+hex
document.querySelectorAll('.colors button').forEach(b=>b.className=b.ariaLabel==='#'+hex?'chosen':'')
s.replaceChildren();s.style.cssText='';s.className=''
}
document.querySelectorAll('input,select').forEach(e=>cache[i][e.id]=e.value)
if(i===3)code=scriptCode(m,a)
if(i===4){
s.className='uiBox'
if(m===2){s.innerHTML='<div style="height:24px;width:100%;background:#333342;border-radius:6px;overflow:hidden"><div style="height:100%;background:#'+hex+';width:'+a+'%"></div></div>'+a+'%'}
else{s.innerHTML='<strong></strong><button></button>';s.firstChild.textContent=cap;s.lastChild.textContent=m?'Comprar • '+a:cta;s.lastChild.style.background='#'+hex;s.lastChild.onclick=()=>s.lastChild.textContent=m?'Em breve':'Menu fechado'}
code=uiCode(m,a,hex,cap,cta)
}
if(i===5){
if(m===2){let size=+val('reach')*6;s.style.cssText='width:'+size+'px;height:'+size+'px;background:radial-gradient(#'+hex+',transparent 70%);opacity:'+a/10}
else for(let j=0;j<a;j++){let el=document.createElement('i');el.className='fx';el.style.cssText='--tint:#'+hex+';--x:'+Math.round((Math.random()-.5)*(m?165:85))+'px;--speed:'+6/val('speed')+'s;--delay:-'+Math.random()*6+'s;border-radius:'+(m?50:0)+'%';s.append(el)}
code=fxCode(m,a,hex)
}
$('pre').textContent=code
}
function scriptCode(m,a){
if(!m)return `-- LocalScript em StarterPlayerScripts
local actions = game:GetService("ContextActionService")
local player = game.Players.LocalPlayer
local function sprint(_, state)
    local char = player.Character
    local hum = char and char:FindFirstChildOfClass("Humanoid")
    if hum then
        hum.WalkSpeed = state == Enum.UserInputState.Begin and ${a} or 16
    end
    return Enum.ContextActionResult.Sink
end
actions:BindAction("KrowRun", sprint, true, Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonX)
actions:SetTitle("KrowRun", "Correr")
actions:SetPosition("KrowRun", UDim2.new(1, -150, 1, -130))`
let header=`-- Script dentro da Part
local part = script.Parent
local players = game:GetService("Players")
`
let touch=`part.Touched:Connect(function(hit)
    local char = hit.Parent
    local player = players:GetPlayerFromCharacter(char)
    if not player then return end
    local hum = char:FindFirstChildOfClass("Humanoid")
    if not hum or hum.Health <= 0 then return end
`
if(m===1)return header+`local bound = setmetatable({}, {__mode = "k"})
`+touch+`    player:SetAttribute("KrowSpawn", part.Position + Vector3.new(0, part.Size.Y/2 + ${a}, 0))
    if bound[player] then return end
    bound[player] = true
    if player:GetAttribute("KrowBound") then return end
    player:SetAttribute("KrowBound", true)
    player.CharacterAdded:Connect(function(nextChar)
        local root = nextChar:WaitForChild("HumanoidRootPart", 10)
        local pos = player:GetAttribute("KrowSpawn")
        if root and pos then nextChar:PivotTo(CFrame.new(pos)) end
    end)
end)`
if(m===2)return header+'local busy = false\n'+touch+`    if busy then return end
    busy = true
    local stats = player:FindFirstChild("leaderstats")
    if not stats then
        stats = Instance.new("Folder")
        stats.Name = "leaderstats"
        stats.Parent = player
    end
    local coins = stats:FindFirstChild("Moedas")
    if not coins then
        coins = Instance.new("IntValue")
        coins.Name = "Moedas"
        coins.Parent = stats
    end
    coins.Value += ${a}
    local alpha, solid = part.Transparency, part.CanCollide
    part.Transparency = 1
    part.CanCollide = false
    task.wait(${val('wait')})
    part.Transparency = alpha
    part.CanCollide = solid
    busy = false
end)`
return header+`local target = workspace:WaitForChild("Destino")
`+touch+`    local now = time()
    if now < (char:GetAttribute("KrowNext") or 0) then return end
    char:SetAttribute("KrowNext", now + 1)
    char:PivotTo(target.CFrame + Vector3.new(0, target.Size.Y / 2 + ${a}, 0))
end)`
}
function uiCode(m,a,h,cap,cta){
return `-- LocalScript em StarterPlayerScripts
local player = game.Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "KrowUI"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")
local function make(kind, parent, y, height, color)
    local el = Instance.new(kind)
    el.Size = UDim2.new(1, -32, 0, height)
    el.Position = UDim2.fromOffset(16, y)
    el.BackgroundColor3 = Color3.fromHex(color)
    el.BorderSizePixel = 0
    Instance.new("UICorner", el)
    el.Parent = parent
    return el
end
local box = make("Frame", gui, 0, ${m===2?80:132}, "161622")
box.AnchorPoint = Vector2.new(0.5, 0.5)
box.Position = UDim2.fromScale(0.5, ${m===2?0.15:0.5})
local limit = Instance.new("UISizeConstraint", box)
limit.MaxSize = Vector2.new(280, 150)
local label = make("TextLabel", box, ${m===2?44:16}, 32, "161622")
label.TextColor3 = Color3.new(1,1,1)
label.TextScaled = true
`+(m===2?`local track = make("Frame", box, 14, 24, "333342")
local fill = make("Frame", track, 0, 24, "${h}")
fill.Position = UDim2.fromOffset(0,0)
local function bind(char)
    local hum = char:WaitForChild("Humanoid")
    local function refresh()
        local ratio = math.clamp(hum.Health / math.max(1,hum.MaxHealth),0,1)
        fill.Size = UDim2.fromScale(ratio,1)
        label.Text = math.round(ratio*100) .. "%"
    end
    hum.HealthChanged:Connect(refresh)
    hum:GetPropertyChangedSignal("MaxHealth"):Connect(refresh)
    refresh()
end
player.CharacterAdded:Connect(bind)
if player.Character then bind(player.Character) end`:`label.Text = ${JSON.stringify(cap)}
local btn = make("TextButton",box,68,44,"${h}")
btn.TextColor3 = Color3.new(1,1,1)
btn.TextScaled = true
btn.Text = ${JSON.stringify(m?'Comprar • '+a:cta)}
btn.Activated:Connect(function()
    ${m?'btn.Text = "Em breve" -- Somente visual':'gui.Enabled = false'}
end)`)
}
function fxCode(m,a,h){
return `-- Script dentro da Part
local tint = Color3.fromHex("${h}")
`+(m===2?`local light = Instance.new("PointLight")
light.Color = tint
light.Range = ${val('reach')}
light.Brightness = ${a}
light.Parent = script.Parent`:`local origin = Instance.new("Attachment",script.Parent)
local fx = Instance.new("ParticleEmitter")
fx.Color = ColorSequence.new(tint)
fx.Texture = "rbxasset://textures/particles/sparkles_main.dds"
fx.LightEmission = 0.8
fx.Rate = ${a}
fx.Speed = NumberRange.new(${val('speed')})
fx.Lifetime = NumberRange.new(0.6,1.2)
fx.Size = NumberSequence.new(${m?1.2:0.4},0)
fx.SpreadAngle = Vector2.new(${m?'65,65':'25,25'})
fx.Parent = origin`)
}
openTool(0)
