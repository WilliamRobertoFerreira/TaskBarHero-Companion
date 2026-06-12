const translations = {
    'pt-BR': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Gerencie o tempo dos seus baús de forma eficiente',
        defaultDuration: 'Duração padrão (min)',
        addChest: 'Adicionar Novo Baú',
        start: '▶ O baú dropou',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'ROTA DE FARM PARA BAÚS COMUNS',
        legendSubtitle: 'Para funcionar, você tem de deixar todos os seus slots de baú marrom cheios, isso força o jogo a te dar um baú de stage (baú azul) garantido.',
        diffNormal: '(Normal)',
        diffNightmare: '(Pesadelo)',
        diffHell: '(Inferno)',
        diffTorment: '(Tormento)',
        hideLegend: 'Esconder',
        showLegend: 'Mostrar',
        addRoute: 'Adicionar Rota Padrão',
        act1: 'Ato 1',
        act2: 'Ato 2',
        act3: 'Ato 3',
        guideTitle: '📖 GUIA COMPLETO DE FARM',
        guideSubtitle: 'Aprenda a rotacionar mapas, calcular a % de drop e usar os cronômetros para maximizar seus ganhos.',
        hideGuide: 'Esconder',
        showGuide: 'Mostrar',
        statTotal: 'Total de Baús',
        statAvg: 'Média Diária',
        statBest: 'Melhor Dia',
        statEstTime: 'Tempo Estimado (Horas)',
        statMaxStreak: 'Maior Sequência',
        statActiveDays: 'Dias Ativos',
        statConsistency: 'Consistência (Últimos 14 Dias)',
        statLogTitle: 'Histórico de Atividades',
        statClearLog: 'Limpar Histórico',
        statNoLogs: 'Nenhum registro ainda. Comece a farmar!',
        optTabAnalytics: 'Estatísticas',
        optTabGuide: 'Como Usar',
        optInstallApp: 'Instalar App',
        optGlobalMod: '⚙️ Modificadores Globais',
        optExpBonus: 'Bônus de EXP (%)',
        optGoldBonus: 'Bônus de Ouro (%)',
        optGlobalDesc: 'Estes valores serão aplicados automaticamente na tabela e na calculadora abaixo.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Tempo do Cronômetro</h4>
                    <ul>
                        <li>O <strong>baú comum</strong> tem cerca de <strong>14 minutos de cooldown</strong>. Ajuste o campo <em>Duração padrão (min)</em> no topo para 14 enquanto farmar baús comuns.</li>
                        <li>Quando os baús comuns estiverem cheios, mude a duração para <strong>12 minutos</strong> e faça a rotação de <strong>baús de chefe</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Escolha do Mapa</h4>
                    <ul>
                        <li>Adicione os níveis de baú que deseja farmar clicando em <em>Adicionar Novo Baú</em>.</li>
                        <li>Se várias fases tiverem a mesma %, o site prioriza a que tem menos waves e menos vida nos monstros (fase mais curta e inimigos mais fracos).</li>
                        <li>Você pode trocar o mapa manualmente no menu se preferir farmar em outra fase.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Cálculo do Drop % (Bônus de Runa)</h4>
                    <ul>
                        <li>A porcentagem mostrada no mapa é o <strong>drop base da fase</strong>, antes do bônus da sua runa.</li>
                        <li>Essa % é <strong>multiplicada</strong> pelo bônus da sua runa de baú de chefe.</li>
                        <li><strong>Exemplo:</strong> Mapa com 15% e runa com +300% no multiplicador de baú de chefe — o jogo aplica esse +300% em cima dos 15% da fase (<code>15% × 4 = 60% de chance efetiva</code>).</li>
                        <li>Quanto maior a % da fase e o bônus da runa, maior a chance real de dropar o baú.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Exemplo Prático de Rotação (Baús Lv 50, 40 e 30)</h4>
                    <ol>
                        <li>Adicione os 3 baús (Lv 50, Lv 40 e Lv 30) no site.</li>
                        <li>Entre em um mapa (ex.: Lv 50) e farme até dropar o baú.</li>
                        <li>Quando dropar, clique em <strong>▶ Baú dropou</strong> — o cronômetro daquele nível começa a contar.</li>
                        <li>Enquanto o cronômetro estiver ativo, há <strong>0% de chance</strong> de dropar outro baú daquele nível. Use esse tempo para ir a outro mapa (ex.: Lv 40 ou Lv 30) e farmar um nível diferente.</li>
                        <li>Quando um timer expirar (0:00), volte àquele mapa para tentar o próximo drop.</li>
                        <li><strong>Resultado:</strong> Assim você maximiza itens no mesmo período, alternando entre níveis enquanto os cronômetros rodam nos bastidores.</li>
                    </ol>
                </div>
                <div class="guide-section">
                    <h4>➕ Adicionar e Remover Baús</h4>
                    <ul>
                        <li>Para adicionar um novo cronômetro, clique no botão <strong>"Adicionar Novo Baú"</strong> no topo da aba de Cronômetros.</li>
                        <li>Selecione o Ato, a Dificuldade e a Fase que deseja monitorar. O site salva automaticamente!</li>
                        <li>Para remover, basta clicar no botão vermelho <strong>"Excluir"</strong> no lado direito do cronômetro correspondente.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Como funcionam as Estatísticas</h4>
                    <ul>
                        <li>Sempre que você clica no botão <strong>"▶ Baú dropou"</strong>, o aplicativo registra aquele baú no Histórico.</li>
                        <li>O <strong>Gráfico de Consistência</strong> reflete seu desempenho diário nos últimos 14 dias (baseado no volume de baús).</li>
                        <li>O <strong>Histórico de Atividades</strong> exibe exatamente a hora, o ato e a fase dos seus últimos 50 baús coletados. Você pode limpá-lo a qualquer momento.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>💾 Como funciona o Backup / Salvar</h4>
                    <ul>
                        <li>O aplicativo <strong>salva tudo automaticamente</strong> no seu navegador em tempo real (cronômetros, configurações de volume, estatísticas).</li>
                        <li>Na aba <strong>Backup / Salvar</strong>, você pode <strong>Exportar</strong> todos os seus dados para um arquivo (ideal caso você queira formatar o PC, mudar de navegador ou limpar o cache).</li>
                        <li>Posteriormente, basta usar a opção <strong>Importar</strong> enviando esse mesmo arquivo para restaurar todo o seu progresso.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📲 Instalando como App (PWA)</h4>
                    <ul>
                        <li>Para rodar este aplicativo em uma janela separada do navegador (e ter suporte offline), clique em <strong>"Instalar App"</strong> no menu lateral.</li>
                        <li>Se o botão de instalar não abrir uma notificação (ou se estiver desativado), instale manualmente pelo seu navegador:</li>
                        <ul>
                            <li><strong>No Google Chrome (PC):</strong> Clique no menu (três pontinhos) > <em>"Salvar e compartilhar"</em> > <em>"Instalar página como aplicativo"</em>.</li>
                            <li><strong>No Google Chrome (Celular):</strong> Clique no menu (três pontinhos) > <em>"Adicionar à Tela Inicial"</em>.</li>
                            <li><strong>No Microsoft Edge (PC):</strong> Clique no menu (três pontinhos) > <em>"Aplicativos"</em> > <em>"Instalar este site como um aplicativo"</em>.</li>
                        </ul>
                    </ul>
                </div>`
    },
    'en': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Manage your chest timers efficiently',
        defaultDuration: 'Default duration (min)',
        addChest: 'Add New Chest',
        start: '▶ Chest dropped',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'COMMON CHEST FARMING ROUTE',
        legendSubtitle: 'For this to work, you must leave all your brown chest slots full; this forces the game to guarantee a stage chest (blue chest).',
        diffNormal: '(Normal)',
        diffNightmare: '(Nightmare)',
        diffHell: '(Hell)',
        diffTorment: '(Torment)',
        hideLegend: 'Hide',
        showLegend: 'Show',
        addRoute: 'Add Standard Route',
        act1: 'Act 1',
        act2: 'Act 2',
        act3: 'Act 3',
        guideTitle: '📖 COMPLETE FARMING GUIDE',
        guideSubtitle: 'Learn to rotate maps, calculate drop % and use timers to maximize your gains.',
        hideGuide: 'Hide',
        showGuide: 'Show',
        statTotal: 'Total Chests',
        statAvg: 'Daily Average',
        statBest: 'Best Day',
        statEstTime: 'Estimated Time (Hours)',
        statMaxStreak: 'Max Streak',
        statActiveDays: 'Active Days',
        statConsistency: 'Consistency (Last 14 Days)',
        statLogTitle: 'Activity Log',
        statClearLog: 'Clear Log',
        statNoLogs: 'No records yet. Start farming!',
        optTabAnalytics: 'Analytics',
        optTabGuide: 'How to Use',
        optInstallApp: 'Install App',
        optGlobalMod: '⚙️ Global Modifiers',
        optExpBonus: 'EXP Bonus (%)',
        optGoldBonus: 'Gold Bonus (%)',
        optGlobalDesc: 'These values will be automatically applied in the table and calculator below.',
        optGlobalMod: '⚙️ Global Modifiers',
        optExpBonus: 'EXP Bonus (%)',
        optGoldBonus: 'Gold Bonus (%)',
        optGlobalDesc: 'These values will be automatically applied in the table and calculator below.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Timer Duration</h4>
                    <ul>
                        <li>The <strong>common chest</strong> has about <strong>14 minutes of cooldown</strong>. Adjust the <em>Default duration (min)</em> field at the top to 14 while farming common chests.</li>
                        <li>When the common chests are full, change the duration to <strong>12 minutes</strong> and rotate <strong>boss chests</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Map Choice</h4>
                    <ul>
                        <li>Add the chest levels you want to farm by clicking on <em>Add New Chest</em>.</li>
                        <li>If several phases have the same %, the site prioritizes the one with fewer waves and less monster health (shorter phase and weaker enemies).</li>
                        <li>You can manually change the map in the menu if you prefer to farm in another phase.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Drop % Calculation (Rune Bonus)</h4>
                    <ul>
                        <li>The percentage shown on the map is the <strong>phase's base drop</strong>, before your rune's bonus.</li>
                        <li>This % is <strong>multiplied</strong> by your boss chest rune bonus.</li>
                        <li><strong>Example:</strong> Map with 15% and rune with +300% boss chest multiplier — the game applies this +300% on top of the phase's 15% (<code>15% × 4 = 60% effective chance</code>).</li>
                        <li>The higher the phase's % and the rune's bonus, the higher the real chance of dropping the chest.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Practical Rotation Example (Chests Lv 50, 40, and 30)</h4>
                    <ol>
                        <li>Add the 3 chests (Lv 50, Lv 40, and Lv 30) to the site.</li>
                        <li>Enter a map (e.g., Lv 50) and farm until the chest drops.</li>
                        <li>When it drops, click <strong>▶ Chest dropped</strong> — that level's timer starts counting.</li>
                        <li>While the timer is active, there is a <strong>0% chance</strong> of dropping another chest of that level. Use this time to go to another map (e.g., Lv 40 or Lv 30) and farm a different level.</li>
                        <li>When a timer expires (0:00), return to that map to attempt the next drop.</li>
                        <li><strong>Result:</strong> This maximizes items in the same period, switching between levels while the timers run in the background.</li>
                    </ol>
                </div>
                <div class="guide-section">
                    <h4>➕ Adding and Removing Chests</h4>
                    <ul>
                        <li>To add a new timer, click the <strong>"Add New Chest"</strong> button at the top of the Timers tab.</li>
                        <li>Select the Act, Difficulty, and Phase you want to monitor. The site saves it automatically!</li>
                        <li>To remove, simply click the red <strong>"Delete"</strong> button on the right side of the corresponding timer.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 How Statistics Work</h4>
                    <ul>
                        <li>Whenever you click the <strong>"▶ Chest dropped"</strong> button, the app registers that chest in the Log.</li>
                        <li>The <strong>Consistency Chart</strong> reflects your daily performance over the last 14 days (based on chest volume).</li>
                        <li>The <strong>Activity Log</strong> displays the exact time, act, and phase of your last 50 collected chests. You can clear it anytime.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>💾 How Backup / Save Works</h4>
                    <ul>
                        <li>The app <strong>saves everything automatically</strong> in your browser in real time (timers, volume settings, stats).</li>
                        <li>In the <strong>Backup / Save</strong> tab, you can <strong>Export</strong> all your data to a file (ideal if you format your PC, switch browsers, or clear cache).</li>
                        <li>Later, just use the <strong>Import</strong> option uploading that same file to restore all your progress.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📲 Installing as an App (PWA)</h4>
                    <ul>
                        <li>To run this app in a separate browser window (with offline support), click <strong>"Install App"</strong> in the sidebar.</li>
                        <li>If the install button doesn't trigger a prompt (or is disabled), install it manually through your browser:</li>
                        <ul>
                            <li><strong>On Google Chrome (PC):</strong> Click the menu (three dots) > <em>"Save and share"</em> > <em>"Install page as app"</em>.</li>
                            <li><strong>On Google Chrome (Mobile):</strong> Click the menu (three dots) > <em>"Add to Home screen"</em>.</li>
                            <li><strong>On Microsoft Edge (PC):</strong> Click the menu (three dots) > <em>"Apps"</em> > <em>"Install this site as an app"</em>.</li>
                        </ul>
                    </ul>
                </div>`
    },
    'ko': {
        title: 'Task Bar Hero Companion',
        subtitle: '상자 타이머를 효율적으로 관리하세요',
        defaultDuration: '기본 지속 시간(분)',
        addChest: '새 상자 추가',
        start: '▶ 상자 드롭됨',
        reset: '⟳',
        delete: '✕',
        legendTitle: '일반 상자 슬롯 채우기',
        legendSubtitle: '작동하려면 모든 갈색 상자 슬롯을 꽉 채워야 합니다. 이렇게 하면 게임에서 스테이지 상자(파란색 상자)를 확정적으로 드롭합니다.',
        diffNormal: '(노멀)',
        diffNightmare: '(악몽)',
        diffHell: '(지옥)',
        diffTorment: '(고행)',
        hideLegend: '숨기기',
        showLegend: '표시',
        addRoute: '기본 루트 추가',
        act1: '1막',
        act2: '2막',
        act3: '3막',
        guideTitle: '📖 전체 파밍 가이드',
        guideSubtitle: '맵 로테이션, 드롭 % 계산 및 타이머를 사용하여 수익을 극대화하는 방법을 알아보세요.',
        hideGuide: '숨기기',
        showGuide: '표시',
        statTotal: '총 상자',
        statAvg: '일일 평균',
        statBest: '최고의 날',
        statEstTime: '예상 시간 (시간)',
        statMaxStreak: '최대 연속',
        statActiveDays: '활동 일수',
        statConsistency: '일관성 (최근 14일)',
        statLogTitle: '활동 기록',
        statClearLog: '기록 지우기',
        statNoLogs: '아직 기록이 없습니다. 파밍을 시작하세요!',
        optTabAnalytics: '통계',
        optTabGuide: '사용 방법',
        optInstallApp: '앱 설치',
        optGlobalMod: '⚙️ 글로벌 모디파이어',
        optExpBonus: '경험치 보너스 (%)',
        optGoldBonus: '골드 보너스 (%)',
        optGlobalDesc: '이 값들은 아래의 표와 계산기에 자동으로 적용됩니다.',
        optGlobalMod: '⚙️ 글로벌 모디파이어',
        optExpBonus: '경험치 보너스 (%)',
        optGoldBonus: '골드 보너스 (%)',
        optGlobalDesc: '이 값들은 아래의 표와 계산기에 자동으로 적용됩니다.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ 타이머 지속 시간</h4>
                    <ul>
                        <li><strong>일반 상자</strong>는 약 <strong>14분의 재사용 대기시간</strong>이 있습니다. 일반 상자를 파밍하는 동안 상단의 <em>기본 지속 시간(분)</em>을 14로 조정하세요.</li>
                        <li>일반 상자가 꽉 차면 시간을 <strong>12분</strong>으로 변경하고 <strong>보스 상자</strong>를 로테이션하세요.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ 맵 선택</h4>
                    <ul>
                        <li><em>새 상자 추가</em>를 클릭하여 파밍하고 싶은 상자 레벨을 추가하세요.</li>
                        <li>여러 단계가 동일한 %를 갖는 경우, 사이트는 웨이브가 적고 몬스터 체력이 낮은(단계가 짧고 적이 약한) 단계를 우선시합니다.</li>
                        <li>다른 단계에서 파밍하고 싶다면 메뉴에서 수동으로 맵을 변경할 수 있습니다.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 드롭 % 계산 (룬 보너스)</h4>
                    <ul>
                        <li>맵에 표시된 비율은 룬의 보너스가 적용되기 전의 <strong>단계 기본 드롭률</strong>입니다.</li>
                        <li>이 %는 보스 상자 룬 보너스와 <strong>곱해집니다</strong>.</li>
                        <li><strong>예시:</strong> 드롭률 15% 맵과 +300% 보스 상자 배율을 가진 룬 — 게임은 단계의 15% 위에 이 +300%를 적용합니다 (<code>15% × 4 = 60% 실제 확률</code>).</li>
                        <li>단계의 %와 룬 보너스가 높을수록 상자를 떨어뜨릴 실제 확률이 높아집니다.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ 실용적인 로테이션 예시 (레벨 50, 40, 30 상자)</h4>
                    <ol>
                        <li>사이트에 3개의 상자 (레벨 50, 레벨 40, 레벨 30)를 추가하세요.</li>
                        <li>맵(예: 레벨 50)에 들어가 상자가 드롭될 때까지 파밍하세요.</li>
                        <li>드롭되면 <strong>▶ 상자 드롭됨</strong>을 클릭하세요 — 해당 레벨의 타이머가 시작됩니다.</li>
                        <li>타이머가 활성화된 동안 해당 레벨의 다른 상자가 드롭될 <strong>확률은 0%</strong>입니다. 이 시간을 사용하여 다른 맵(예: 레벨 40 또는 레벨 30)으로 이동해 다른 레벨을 파밍하세요.</li>
                        <li>타이머가 만료되면 (0:00) 다음 드롭을 시도하기 위해 해당 맵으로 돌아가세요.</li>
                        <li><strong>결과:</strong> 이렇게 하면 백그라운드에서 타이머가 실행되는 동안 레벨을 번갈아 가며 동일한 기간 동안 아이템을 극대화할 수 있습니다.</li>
                    </ol>
                </div>`
    },
    'es': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Gestiona el tiempo de tus cofres de forma eficiente',
        defaultDuration: 'Duración por defecto (min)',
        addChest: 'Añadir Nuevo Cofre',
        start: '▶ El cofre cayó',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'LLENA TUS ESPACIOS DE COFRES COMUNES',
        legendSubtitle: 'Para que funcione, debes dejar todos tus espacios de cofres marrones llenos; esto obliga al juego a garantizar un cofre de etapa (cofre azul).',
        diffNormal: '(Normal)',
        diffNightmare: '(Pesadilla)',
        diffHell: '(Infierno)',
        diffTorment: '(Tormento)',
        hideLegend: 'Ocultar',
        showLegend: 'Mostrar',
        addRoute: 'Añadir Ruta Estándar',
        act1: 'Acto 1',
        act2: 'Acto 2',
        act3: 'Acto 3',
        guideTitle: '📖 GUÍA COMPLETA DE FARMEO',
        guideSubtitle: 'Aprende a rotar mapas, calcular el % de drop y usar los temporizadores para maximizar tus ganancias.',
        hideGuide: 'Ocultar',
        showGuide: 'Mostrar',
        statTotal: 'Cofres Totales',
        statAvg: 'Promedio Diario',
        statBest: 'Mejor Día',
        statEstTime: 'Tiempo Estimado (Horas)',
        statMaxStreak: 'Racha Máxima',
        statActiveDays: 'Días Activos',
        statConsistency: 'Consistencia (Últimos 14 Días)',
        statLogTitle: 'Historial de Actividades',
        statClearLog: 'Limpiar Historial',
        statNoLogs: 'Aún no hay registros. ¡Empieza a farmear!',
        optTabAnalytics: 'Estadísticas',
        optTabGuide: 'Cómo Usar',
        optInstallApp: 'Instalar App',
        optGlobalMod: '⚙️ Modificadores Globales',
        optExpBonus: 'Bono de EXP (%)',
        optGoldBonus: 'Bono de Oro (%)',
        optGlobalDesc: 'Estos valores se aplicarán automáticamente en la tabla y en la calculadora de abajo.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Duración del Temporizador</h4>
                    <ul>
                        <li>El <strong>cofre común</strong> tiene alrededor de <strong>14 minutos de tiempo de reutilización</strong>. Ajusta el campo <em>Duración por defecto (min)</em> en la parte superior a 14 mientras farmeas cofres comunes.</li>
                        <li>Cuando los cofres comunes estén llenos, cambia la duración a <strong>12 minutos</strong> y rota los <strong>cofres de jefe</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Elección de Mapa</h4>
                    <ul>
                        <li>Añade los niveles de cofre que deseas farmear haciendo clic en <em>Añadir Nuevo Cofre</em>.</li>
                        <li>Si varias fases tienen el mismo %, el sitio prioriza aquella con menos oleadas y menos salud de los monstruos (fase más corta y enemigos más débiles).</li>
                        <li>Puedes cambiar manualmente el mapa en el menú si prefieres farmear en otra fase.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Cálculo de % de Drop (Bono de Runa)</h4>
                    <ul>
                        <li>El porcentaje mostrado en el mapa es el <strong>drop base de la fase</strong>, antes del bono de tu runa.</li>
                        <li>Este % se <strong>multiplica</strong> por tu bono de runa de cofre de jefe.</li>
                        <li><strong>Ejemplo:</strong> Mapa con 15% y runa con multiplicador de cofre de jefe de +300% — el juego aplica este +300% sobre el 15% de la fase (<code>15% × 4 = 60% de probabilidad efectiva</code>).</li>
                        <li>Cuanto mayor sea el % de la fase y el bono de la runa, mayor será la probabilidad real de que caiga el cofre.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Ejemplo Práctico de Rotación (Cofres Niv. 50, 40 y 30)</h4>
                    <ol>
                        <li>Añade los 3 cofres (Niv. 50, Niv. 40 y Niv. 30) en el sitio.</li>
                        <li>Entra a un mapa (ej.: Niv. 50) y farmea hasta que caiga el cofre.</li>
                        <li>Cuando caiga, haz clic en <strong>▶ El cofre cayó</strong> — el temporizador de ese nivel comenzará a contar.</li>
                        <li>Mientras el temporizador esté activo, hay un <strong>0% de probabilidad</strong> de que caiga otro cofre de ese nivel. Usa este tiempo para ir a otro mapa (ej.: Niv. 40 o Niv. 30) y farmear un nivel diferente.</li>
                        <li>Cuando un temporizador expire (0:00), regresa a ese mapa para intentar el próximo drop.</li>
                        <li><strong>Resultado:</strong> De esta manera maximizas los ítems en el mismo período, alternando entre niveles mientras los temporizadores corren en segundo plano.</li>
                    </ol>
                </div>`
    },
    'fr': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Gérez le temps de vos coffres efficacement',
        defaultDuration: 'Durée par défaut (min)',
        addChest: 'Ajouter un nouveau coffre',
        start: '▶ Coffre tombé',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'REMPLISSEZ VOS EMPLACEMENTS DE COFFRES COMMUNS',
        legendSubtitle: "Pour que cela fonctionne, vous devez laisser tous vos emplacements de coffres marron pleins ; cela force le jeu à garantir un coffre d'étape (coffre bleu).",
        diffNormal: '(Normal)',
        diffNightmare: '(Cauchemar)',
        diffHell: '(Enfer)',
        diffTorment: '(Tourment)',
        hideLegend: 'Cacher',
        showLegend: 'Afficher',
        addRoute: 'Ajouter la Route Standard',
        act1: 'Acte 1',
        act2: 'Acte 2',
        act3: 'Acte 3',
        guideTitle: '📖 GUIDE COMPLET DE FARMING',
        guideSubtitle: 'Apprenez à faire une rotation des cartes, calculer le % de butin et utiliser les chronomètres pour maximiser vos gains.',
        hideGuide: 'Cacher',
        showGuide: 'Afficher',
        statTotal: 'Total des Coffres',
        statAvg: 'Moyenne Quotidienne',
        statBest: 'Meilleur Jour',
        statEstTime: 'Temps Estimé (Heures)',
        statMaxStreak: 'Série Max',
        statActiveDays: 'Jours Actifs',
        statConsistency: 'Régularité (14 Derniers Jours)',
        statLogTitle: "Journal d'Activité",
        statClearLog: 'Effacer le Journal',
        statNoLogs: 'Aucun enregistrement. Commencez à farmer !',
        optTabAnalytics: 'Statistiques',
        optTabGuide: 'Comment Utiliser',
        optInstallApp: "Installer l'App",
        optGlobalMod: '⚙️ Modificateurs Globaux',
        optExpBonus: 'Bonus d\'EXP (%)',
        optGoldBonus: 'Bonus d\'Or (%)',
        optGlobalDesc: 'Ces valeurs seront automatiquement appliquées dans le tableau et la calculatrice ci-dessous.',
        optGlobalMod: '⚙️ Modificateurs Globaux',
        optExpBonus: 'Bonus d\'EXP (%)',
        optGoldBonus: 'Bonus d\'Or (%)',
        optGlobalDesc: 'Ces valeurs seront automatiquement appliquées dans le tableau et la calculatrice ci-dessous.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Durée du Chronomètre</h4>
                    <ul>
                        <li>Le <strong>coffre commun</strong> a environ <strong>14 minutes de temps de recharge</strong>. Réglez le champ <em>Durée par défaut (min)</em> en haut sur 14 lors du farming des coffres communs.</li>
                        <li>Lorsque les coffres communs sont pleins, passez la durée à <strong>12 minutes</strong> et faites une rotation des <strong>coffres de boss</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Choix de la Carte</h4>
                    <ul>
                        <li>Ajoutez les niveaux de coffre que vous souhaitez farmer en cliquant sur <em>Ajouter un nouveau coffre</em>.</li>
                        <li>Si plusieurs phases ont le même %, le site priorise celle avec le moins de vagues et le moins de points de vie des monstres (phase plus courte et ennemis plus faibles).</li>
                        <li>Vous pouvez changer manuellement la carte dans le menu si vous préférez farmer dans une autre phase.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Calcul du % de Butin (Bonus de Rune)</h4>
                    <ul>
                        <li>Le pourcentage indiqué sur la carte est le <strong>butin de base de la phase</strong>, avant le bonus de votre rune.</li>
                        <li>Ce % est <strong>multiplié</strong> par le bonus de votre rune de coffre de boss.</li>
                        <li><strong>Exemple :</strong> Carte avec 15% et rune avec multiplicateur de coffre de boss de +300% — le jeu applique ce +300% au-dessus des 15% de la phase (<code>15% × 4 = 60% de chance effective</code>).</li>
                        <li>Plus le % de la phase et le bonus de la rune sont élevés, plus la chance réelle de faire tomber le coffre est grande.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Exemple Pratique de Rotation (Coffres Niv. 50, 40 et 30)</h4>
                    <ol>
                        <li>Ajoutez les 3 coffres (Niv. 50, Niv. 40 et Niv. 30) sur le site.</li>
                        <li>Entrez dans une carte (ex. : Niv. 50) et farmez jusqu'à ce que le coffre tombe.</li>
                        <li>Quand il tombe, cliquez sur <strong>▶ Coffre tombé</strong> — le chronomètre de ce niveau commence à compter.</li>
                        <li>Tant que le chronomètre est actif, il y a <strong>0% de chance</strong> de faire tomber un autre coffre de ce niveau. Utilisez ce temps pour aller sur une autre carte (ex. : Niv. 40 ou Niv. 30) et farmer un niveau différent.</li>
                        <li>Lorsqu'un chronomètre expire (0:00), retournez à cette carte pour tenter le prochain butin.</li>
                        <li><strong>Résultat :</strong> Ainsi, vous maximisez les objets dans la même période, en alternant les niveaux pendant que les chronomètres tournent en arrière-plan.</li>
                    </ol>
                </div>`
    },
    'pt-PT': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Faça a gestão do tempo dos seus baús de forma eficiente',
        defaultDuration: 'Duração padrão (min)',
        addChest: 'Adicionar Novo Baú',
        start: '▶ O baú dropou',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'ROTA DE FARM PARA BAÚS COMUNS',
        legendSubtitle: 'Para funcionar, tem de deixar todos os seus slots de baú castanho cheios, isso força o jogo a dar-lhe um baú de stage (baú azul) garantido.',
        diffNormal: '(Normal)',
        diffNightmare: '(Pesadelo)',
        diffHell: '(Inferno)',
        diffTorment: '(Tormento)',
        hideLegend: 'Ocultar',
        showLegend: 'Mostrar',
        addRoute: 'Adicionar Rota Padrão',
        act1: 'Ato 1',
        act2: 'Ato 2',
        act3: 'Ato 3',
        guideTitle: '📖 GUIA COMPLETO DE FARM',
        guideSubtitle: 'Aprenda a rotacionar mapas, calcular a % de drop e usar os cronómetros para maximizar os seus ganhos.',
        hideGuide: 'Ocultar',
        showGuide: 'Mostrar',
        statTotal: 'Total de Baús',
        statAvg: 'Média Diária',
        statBest: 'Melhor Dia',
        statEstTime: 'Tempo Estimado (Horas)',
        statMaxStreak: 'Maior Sequência',
        statActiveDays: 'Dias Ativos',
        statConsistency: 'Consistência (Últimos 14 Dias)',
        statLogTitle: 'Histórico de Atividades',
        statClearLog: 'Limpar Histórico',
        statNoLogs: 'Nenhum registo ainda. Comece a farmar!',
        optTabAnalytics: 'Estatísticas',
        optTabGuide: 'Como Usar',
        optInstallApp: 'Instalar App',
        optGlobalMod: '⚙️ Modificadores Globais',
        optExpBonus: 'Bónus de EXP (%)',
        optGoldBonus: 'Bónus de Ouro (%)',
        optGlobalDesc: 'Estes valores serão aplicados automaticamente na tabela e na calculadora abaixo.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Tempo do Cronómetro</h4>
                    <ul>
                        <li>O <strong>baú comum</strong> tem cerca de <strong>14 minutos de cooldown</strong>. Ajuste o campo <em>Duração padrão (min)</em> no topo para 14 enquanto farmar baús comuns.</li>
                        <li>Quando os baús comuns estiverem cheios, mude a duração para <strong>12 minutos</strong> e faça a rotação de <strong>baús de chefe</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Escolha do Mapa</h4>
                    <ul>
                        <li>Adicione os níveis de baú que deseja farmar clicando em <em>Adicionar Novo Baú</em>.</li>
                        <li>Se várias fases tiverem a mesma %, o site prioriza a que tem menos waves e menos vida nos monstros (fase mais curta e inimigos mais fracos).</li>
                        <li>Pode trocar o mapa manualmente no menu se preferir farmar noutra fase.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Cálculo do Drop % (Bónus de Runa)</h4>
                    <ul>
                        <li>A percentagem mostrada no mapa é o <strong>drop base da fase</strong>, antes do bónus da sua runa.</li>
                        <li>Essa % é <strong>multiplicada</strong> pelo bónus da sua runa de baú de chefe.</li>
                        <li><strong>Exemplo:</strong> Mapa com 15% e runa com +300% no multiplicador de baú de chefe — o jogo aplica esse +300% em cima dos 15% da fase (<code>15% × 4 = 60% de chance efetiva</code>).</li>
                        <li>Quanto maior a % da fase e o bónus da runa, maior a chance real de dropar o baú.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Exemplo Prático de Rotação (Baús Lv 50, 40 e 30)</h4>
                    <ol>
                        <li>Adicione os 3 baús (Lv 50, Lv 40 e Lv 30) no site.</li>
                        <li>Entre num mapa (ex.: Lv 50) e farme até dropar o baú.</li>
                        <li>Quando dropar, clique em <strong>▶ O baú dropou</strong> — o cronómetro daquele nível começa a contar.</li>
                        <li>Enquanto o cronómetro estiver ativo, há <strong>0% de chance</strong> de dropar outro baú daquele nível. Use esse tempo para ir a outro mapa (ex.: Lv 40 ou Lv 30) e farmar um nível diferente.</li>
                        <li>Quando um timer expirar (0:00), volte àquele mapa para tentar o próximo drop.</li>
                        <li><strong>Resultado:</strong> Assim maximiza os itens no mesmo período, alternando entre níveis enquanto os cronómetros rodam nos bastidores.</li>
                    </ol>
                </div>`
    },
    'zh-CN': {
        title: 'Task Bar Hero Companion',
        subtitle: '高效管理您的宝箱时间',
        defaultDuration: '默认持续时间（分钟）',
        addChest: '添加新宝箱',
        start: '▶ 宝箱掉落',
        reset: '⟳',
        delete: '✕',
        legendTitle: '填满您的普通宝箱槽',
        legendSubtitle: '为了使其生效，你必须保持所有棕色宝箱槽位已满；这会迫使游戏必定掉落一个关卡宝箱（蓝色宝箱）。',
        diffNormal: '(普通)',
        diffNightmare: '(噩梦)',
        diffHell: '(地狱)',
        diffTorment: '(折磨)',
        hideLegend: '隐藏',
        showLegend: '显示',
        addRoute: '添加标准路线',
        act1: '第一幕',
        act2: '第二幕',
        act3: '第三幕',
        guideTitle: '📖 完整速刷指南',
        guideSubtitle: '学习轮换地图，计算掉落 % 并使用计时器来最大化您的收益。',
        hideGuide: '隐藏',
        showGuide: '显示',
        statTotal: '总宝箱',
        statAvg: '日均',
        statBest: '最佳单日',
        statEstTime: '预计时间(小时)',
        statMaxStreak: '最长连续',
        statActiveDays: '活跃天数',
        statConsistency: '稳定性(最近 14 天)',
        optTabAnalytics: '统计数据',
        optTabGuide: '使用说明',
        optInstallApp: '安装应用',
        optGlobalMod: '⚙️ 全局修饰符',
        optExpBonus: '经验加成 (%)',
        optGoldBonus: '金币加成 (%)',
        optGlobalDesc: '这些值将自动应用于下方的表格和计算器。',
        optGlobalMod: '⚙️ 全局修饰符',
        optExpBonus: '经验加成 (%)',
        optGoldBonus: '金币加成 (%)',
        optGlobalDesc: '这些值将自动应用于下方的表格和计算器。',
        statLogTitle: '活动日志',
        statClearLog: '清除日志',
        statNoLogs: '暂无记录，开始速刷吧！',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ 计时器时长</h4>
                    <ul>
                        <li><strong>普通宝箱</strong>有大约 <strong>14 分钟的冷却时间</strong>。在速刷普通宝箱时，将顶部的 <em>默认持续时间（分钟）</em> 调整为 14。</li>
                        <li>当普通宝箱满了之后，将持续时间更改为 <strong>12 分钟</strong> 并轮换 <strong>Boss 宝箱</strong>。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ 地图选择</h4>
                    <ul>
                        <li>通过点击 <em>添加新宝箱</em> 来添加您想要速刷的宝箱等级。</li>
                        <li>如果几个阶段具有相同的 %，该网站会优先考虑波数较少和怪物生命值较低（阶段较短且敌人较弱）的阶段。</li>
                        <li>如果您喜欢在其他阶段速刷，您可以在菜单中手动更改地图。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 掉落 % 计算（符文加成）</h4>
                    <ul>
                        <li>地图上显示的百分比是 <strong>阶段的基准掉落</strong>，不含您的符文加成。</li>
                        <li>这个 % 会 <strong>乘以</strong> 您的 Boss 宝箱符文加成。</li>
                        <li><strong>示例：</strong> 地图有 15% 以及拥有 +300% Boss 宝箱乘数的符文 — 游戏会将这个 +300% 应用于阶段的 15% 之上（<code>15% × 4 = 60% 实际几率</code>）。</li>
                        <li>阶段的 % 和符文的加成越高，掉落宝箱的实际几率就越高。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ 实际轮换示例（50、40 和 30 级宝箱）</h4>
                    <ol>
                        <li>在网站上添加这 3 个宝箱（50 级、40 级和 30 级）。</li>
                        <li>进入一个地图（例如：50 级）并速刷直到宝箱掉落。</li>
                        <li>当它掉落时，点击 <strong>▶ 宝箱掉落</strong> — 该等级的计时器开始计时。</li>
                        <li>在计时器活动期间，掉落该等级另一个宝箱的 <strong>几率为 0%</strong>。利用这段时间去另一个地图（例如：40 级或 30 级）速刷不同的等级。</li>
                        <li>当计时器到期（0:00）时，返回该地图以尝试下一次掉落。</li>
                        <li><strong>结果：</strong> 通过这种方式，您可以最大化同一时期的物品，在后台计时器运行的同时在各个等级之间交替。</li>
                    </ol>
                </div>`
    },
    'zh-TW': {
        title: 'Task Bar Hero Companion',
        subtitle: '高效管理您的寶箱時間',
        defaultDuration: '預設持續時間（分鐘）',
        addChest: '新增寶箱',
        start: '▶ 寶箱掉落',
        reset: '⟳',
        delete: '✕',
        legendTitle: '填滿您的普通寶箱槽位',
        legendSubtitle: '為了使其生效，你必須保持所有棕色寶箱槽位已滿；這會迫使遊戲必定掉落一個關卡寶箱（藍色寶箱）。',
        diffNormal: '(普通)',
        diffNightmare: '(噩夢)',
        diffHell: '(地獄)',
        diffTorment: '(折磨)',
        hideLegend: '隱藏',
        showLegend: '顯示',
        addRoute: '新增標準路線',
        act1: '第一幕',
        act2: '第二幕',
        act3: '第三幕',
        guideTitle: '📖 完整速刷指南',
        guideSubtitle: '學習輪換地圖，計算掉落 % 並使用計時器來最大化您的收益。',
        hideGuide: '隱藏',
        showGuide: '顯示',
        statTotal: '總寶箱',
        statAvg: '日均',
        statBest: '最佳單日',
        statEstTime: '預計時間(小時)',
        statMaxStreak: '最長連續',
        statActiveDays: '活躍天數',
        statConsistency: '穩定性(最近 14 天)',
        optTabAnalytics: '統計數據',
        optTabGuide: '使用說明',
        optInstallApp: '安裝應用',
        optGlobalMod: '⚙️ 全局修飾符',
        optExpBonus: '經驗加成 (%)',
        optGoldBonus: '金幣加成 (%)',
        optGlobalDesc: '這些值將自動應用於下方的表格和計算器。',
        optGlobalMod: '⚙️ 全局修飾符',
        optExpBonus: '經驗加成 (%)',
        optGoldBonus: '金幣加成 (%)',
        optGlobalDesc: '這些值將自動應用於下方的表格和計算器。',
        statLogTitle: '活動日誌',
        statClearLog: '清除日誌',
        statNoLogs: '暫無記錄，開始速刷吧！',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ 計時器時長</h4>
                    <ul>
                        <li><strong>普通寶箱</strong>有大約 <strong>14 分鐘的冷卻時間</strong>。在速刷普通寶箱時，將頂部的 <em>預設持續時間（分鐘）</em> 調整為 14。</li>
                        <li>當普通寶箱滿了之後，將持續時間更改為 <strong>12 分鐘</strong> 並輪換 <strong>Boss 寶箱</strong>。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ 地圖選擇</h4>
                    <ul>
                        <li>透過點擊 <em>新增寶箱</em> 來新增您想要速刷的寶箱等級。</li>
                        <li>如果幾個階段具有相同的 %，該網站會優先考慮波數較少和怪物生命值較低（階段較短且敵人較弱）的階段。</li>
                        <li>如果您喜歡在其他階段速刷，您可以在選單中手動更改地圖。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 掉落 % 計算（符文加成）</h4>
                    <ul>
                        <li>地圖上顯示的百分比是 <strong>階段的基準掉落</strong>，不含您的符文加成。</li>
                        <li>這個 % 會 <strong>乘以</strong> 您的 Boss 寶箱符文加成。</li>
                        <li><strong>範例：</strong> 地圖有 15% 以及擁有 +300% Boss 寶箱乘數的符文 — 遊戲會將這個 +300% 應用於階段的 15% 之上（<code>15% × 4 = 60% 實際機率</code>）。</li>
                        <li>階段的 % 和符文的加成越高，掉落寶箱的實際機率就越高。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ 實際輪換範例（50、40 和 30 級寶箱）</h4>
                    <ol>
                        <li>在網站上新增這 3 個寶箱（50 級、40 級和 30 級）。</li>
                        <li>進入一個地圖（例如：50 級）並速刷直到寶箱掉落。</li>
                        <li>當它掉落時，點擊 <strong>▶ 寶箱掉落</strong> — 該等級的計時器開始計時。</li>
                        <li>在計時器活動期間，掉落該等級另一個寶箱的 <strong>機率為 0%</strong>。利用這段時間去另一個地圖（例如：40 級或 30 級）速刷不同的等級。</li>
                        <li>當計時器到期（0:00）時，返回該地圖以嘗試下一次掉落。</li>
                        <li><strong>結果：</strong> 透過這種方式，您可以最大化同一時期的物品，在後台計時器運行的同時在各個等級之間交替。</li>
                    </ol>
                </div>`
    },
    'de': {
        title: 'TBH Web Chest Timer',
        subtitle: 'Verwalten Sie Ihre Truhen-Timer effizient',
        defaultDuration: 'Standarddauer (Min.)',
        addChest: 'Neue Truhe hinzufügen',
        start: '▶ Truhe gedroppt',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'FÜLLE DEINE NORMALEN TRUHEN-SLOTS',
        legendSubtitle: 'Damit dies funktioniert, musst du all deine braunen Truhen-Slots voll lassen; dies zwingt das Spiel, dir garantiert eine Stufen-Truhe (blaue Truhe) zu geben.',
        diffNormal: '(Normal)',
        diffNightmare: '(Albtraum)',
        diffHell: '(Hölle)',
        diffTorment: '(Qual)',
        hideLegend: 'Ausblenden',
        showLegend: 'Anzeigen',
        addRoute: 'Standardroute Hinzufügen',
        act1: 'Akt 1',
        act2: 'Akt 2',
        act3: 'Akt 3',
        guideTitle: '📖 KOMPLETTER FARM-GUIDE',
        guideSubtitle: 'Lerne Karten zu rotieren, Drop-% zu berechnen und Timer zu nutzen, um deine Ausbeute zu maximieren.',
        hideGuide: 'Ausblenden',
        showGuide: 'Anzeigen',
        statTotal: 'Gesamte Truhen',
        statAvg: 'Tagesdurchschnitt',
        statBest: 'Bester Tag',
        statEstTime: 'Geschätzte Zeit (Stunden)',
        statMaxStreak: 'Längste Serie',
        statActiveDays: 'Aktive Tage',
        statConsistency: 'Konsistenz (Letzte 14 Tage)',
        statLogTitle: 'Aktivitätsprotokoll',
        statClearLog: 'Protokoll Löschen',
        statNoLogs: 'Noch keine Einträge. Fange an zu farmen!',
        optTabAnalytics: 'Statistiken',
        optTabGuide: 'Wie benutzt man',
        optInstallApp: 'App Installieren',
        optGlobalMod: '⚙️ Globale Modifikatoren',
        optExpBonus: 'EXP-Bonus (%)',
        optGoldBonus: 'Gold-Bonus (%)',
        optGlobalDesc: 'Diese Werte werden automatisch in der Tabelle und im Taschenrechner angewendet.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Timer-Dauer</h4>
                    <ul>
                        <li>Die <strong>normale Truhe</strong> hat etwa <strong>14 Minuten Abklingzeit</strong>. Stelle das Feld <em>Standarddauer (Min.)</em> oben auf 14, während du normale Truhen farmst.</li>
                        <li>Wenn die normalen Truhen voll sind, ändere die Dauer auf <strong>12 Minuten</strong> und rotiere <strong>Boss-Truhen</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Kartenwahl</h4>
                    <ul>
                        <li>Füge die Truhenlevel hinzu, die du farmen möchtest, indem du auf <em>Neue Truhe hinzufügen</em> klickst.</li>
                        <li>Wenn mehrere Phasen die gleichen % haben, priorisiert die Website diejenige mit weniger Wellen und weniger Monstergesundheit (kürzere Phase und schwächere Feinde).</li>
                        <li>Du kannst die Karte manuell im Menü ändern, wenn du lieber in einer anderen Phase farmen möchtest.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Drop-%-Berechnung (Runen-Bonus)</h4>
                    <ul>
                        <li>Der auf der Karte angezeigte Prozentsatz ist der <strong>Basis-Drop der Phase</strong>, vor deinem Runen-Bonus.</li>
                        <li>Diese % wird mit deinem Boss-Truhen-Runen-Bonus <strong>multipliziert</strong>.</li>
                        <li><strong>Beispiel:</strong> Karte mit 15% und Rune mit +300% Boss-Truhen-Multiplikator — das Spiel wendet diese +300% auf die 15% der Phase an (<code>15% × 4 = 60% effektive Chance</code>).</li>
                        <li>Je höher die % der Phase und der Bonus der Rune, desto höher ist die tatsächliche Chance, dass die Truhe droppt.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Praktisches Rotationsbeispiel (Truhen Lvl 50, 40 und 30)</h4>
                    <ol>
                        <li>Füge die 3 Truhen (Lvl 50, Lvl 40 und Lvl 30) auf der Website hinzu.</li>
                        <li>Betritt eine Karte (z.B. Lvl 50) und farme, bis die Truhe droppt.</li>
                        <li>Wenn sie droppt, klicke auf <strong>▶ Truhe gedroppt</strong> — der Timer dieses Levels beginnt zu zählen.</li>
                        <li>Während der Timer aktiv ist, besteht eine <strong>0% Chance</strong>, eine weitere Truhe dieses Levels zu droppen. Nutze diese Zeit, um auf eine andere Karte (z.B. Lvl 40 oder Lvl 30) zu gehen und ein anderes Level zu farmen.</li>
                        <li>Wenn ein Timer abläuft (0:00), kehre zu dieser Karte zurück, um den nächsten Drop zu versuchen.</li>
                        <li><strong>Ergebnis:</strong> Auf diese Weise maximierst du Items im selben Zeitraum und wechselst zwischen Leveln, während die Timer im Hintergrund laufen.</li>
                    </ol>
                </div>`
    },
    'ru': {
        title: 'Task Bar Hero Companion',
        subtitle: 'Эффективно управляйте таймерами сундуков',
        defaultDuration: 'Стандартная длительность (мин)',
        addChest: 'Добавить новый сундук',
        start: '▶ Сундук выпал',
        reset: '⟳',
        delete: '✕',
        legendTitle: 'ЗАПОЛНИТЕ СЛОТЫ ОБЫЧНЫХ СУНДУКОВ',
        legendSubtitle: 'Чтобы это сработало, вы должны оставить все слоты для коричневых сундуков заполненными; это заставит игру гарантированно выдать сундук этапа (синий сундук).',
        diffNormal: '(Обычный)',
        diffNightmare: '(Кошмар)',
        diffHell: '(Ад)',
        diffTorment: '(Истязание)',
        hideLegend: 'Скрыть',
        showLegend: 'Показать',
        addRoute: 'Добавить Стандартный Маршрут',
        act1: 'Акт 1',
        act2: 'Акт 2',
        act3: 'Акт 3',
        guideTitle: '📖 ПОЛНОЕ РУКОВОДСТВО ПО ФАРМУ',
        guideSubtitle: 'Узнайте, как чередовать карты, вычислять % выпадения и использовать таймеры для максимизации добычи.',
        hideGuide: 'Скрыть',
        showGuide: 'Показать',
        statTotal: 'Всего Сундуков',
        statAvg: 'В Среднем за День',
        statBest: 'Лучший День',
        statEstTime: 'Ожидаемое Время (Часы)',
        statMaxStreak: 'Макс. Серия',
        statActiveDays: 'Активные Дни',
        statConsistency: 'Стабильность (Последние 14 Дней)',
        statLogTitle: 'Журнал Активности',
        statClearLog: 'Очистить Журнал',
        statNoLogs: 'Пока нет записей. Начните фармить!',
        optTabAnalytics: 'Аналитика',
        optTabGuide: 'Как использовать',
        optInstallApp: 'Установить Приложение',
        optGlobalMod: '⚙️ Глобальные Модификаторы',
        optExpBonus: 'Бонус Опыта (%)',
        optGoldBonus: 'Бонус Золота (%)',
        optGlobalDesc: 'Эти значения будут автоматически применяться в таблице и калькуляторе ниже.',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ Длительность Таймера</h4>
                    <ul>
                        <li>Обычный <strong>сундук</strong> имеет около <strong>14 минут перезарядки</strong>. Настройте поле <em>Стандартная длительность (мин)</em> в верхней части на 14 во время фарма обычных сундуков.</li>
                        <li>Когда обычные сундуки заполнятся, измените длительность на <strong>12 минут</strong> и чередуйте <strong>сундуки боссов</strong>.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ Выбор Карты</h4>
                    <ul>
                        <li>Добавьте уровни сундуков, которые вы хотите фармить, нажав <em>Добавить новый сундук</em>.</li>
                        <li>Если у нескольких этапов одинаковый %, сайт отдает приоритет тому, где меньше волн и меньше здоровья у монстров (более короткий этап и более слабые враги).</li>
                        <li>Вы можете вручную изменить карту в меню, если предпочитаете фармить на другом этапе.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 Расчет % Выпадения (Бонус Руны)</h4>
                    <ul>
                        <li>Процент, показанный на карте, - это <strong>базовое выпадение этапа</strong>, до бонуса вашей руны.</li>
                        <li>Этот % <strong>умножается</strong> на бонус вашей руны сундука босса.</li>
                        <li><strong>Пример:</strong> Карта с 15% и руна с +300% множителем сундука босса — игра применяет эти +300% поверх 15% этапа (<code>15% × 4 = 60% эффективного шанса</code>).</li>
                        <li>Чем выше % этапа и бонус руны, тем выше реальный шанс выпадения сундука.</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ Практический Пример Чередования (Сундуки Ур. 50, 40 и 30)</h4>
                    <ol>
                        <li>Добавьте 3 сундука (Ур. 50, Ур. 40 и Ур. 30) на сайт.</li>
                        <li>Войдите на карту (напр.: Ур. 50) и фармите, пока не выпадет сундук.</li>
                        <li>Когда он выпадет, нажмите <strong>▶ Сундук выпал</strong> — начнется отсчет таймера этого уровня.</li>
                        <li>Пока таймер активен, вероятность выпадения другого сундука этого уровня равна <strong>0%</strong>. Используйте это время, чтобы перейти на другую карту (напр.: Ур. 40 или Ур. 30) и фармить другой уровень.</li>
                        <li>Когда таймер истечет (0:00), вернитесь на эту карту, чтобы попытаться получить следующее выпадение.</li>
                        <li><strong>Результат:</strong> Таким образом, вы максимизируете количество предметов за тот же период, чередуя уровни, пока таймеры работают в фоновом режиме.</li>
                    </ol>
                </div>`
    },
    'ja': {
        title: 'Task Bar Hero Companion',
        subtitle: '宝箱のタイマーを効率的に管理する',
        defaultDuration: 'デフォルト時間 (分)',
        addChest: '新しい宝箱を追加',
        start: '▶ 宝箱ドロップ',
        reset: '⟳',
        delete: '✕',
        legendTitle: '通常宝箱の周回ルート',
        legendSubtitle: 'これを機能させるには、茶色の宝箱スロットをすべて埋めておく必要があります。これにより、ゲームはステージ宝箱（青い宝箱）を確定でドロップします。',
        diffNormal: '(ノーマル)',
        diffNightmare: '(ナイトメア)',
        diffHell: '(ヘル)',
        diffTorment: '(トーメント)',
        hideLegend: '隠す',
        showLegend: '表示',
        addRoute: '標準ルートを追加',
        act1: '第1章',
        act2: '第2章',
        act3: '第3章',
        guideTitle: '📖 完全なファームガイド',
        guideSubtitle: 'マップのローテーション、ドロップ率の計算、タイマーを活用して収益を最大化する方法を学びます。',
        hideGuide: '隠す',
        showGuide: '表示',
        statTotal: '合計宝箱',
        statAvg: '1日平均',
        statBest: '最高の日',
        statEstTime: '推定時間 (時間)',
        statMaxStreak: '最大連続',
        statActiveDays: 'アクティブな日数',
        statConsistency: '一貫性 (過去14日間)',
        statLogTitle: 'アクティビティログ',
        statClearLog: 'ログをクリア',
        statNoLogs: 'まだ記録がありません。ファームを開始しましょう！',
        optTabAnalytics: '統計',
        optTabGuide: '使い方',
        optInstallApp: 'アプリをインストール',
        optGlobalMod: '⚙️ グローバルモディファイア',
        optExpBonus: '経験値ボーナス (%)',
        optGoldBonus: 'ゴールドボーナス (%)',
        optGlobalDesc: 'これらの値は、下の表と計算機に自動的に適用されます。',
        guideContent: `
                <div class="guide-section">
                    <h4>⏱️ タイマーの時間</h4>
                    <ul>
                        <li><strong>通常の宝箱</strong>のクールダウンは約<strong>14分</strong>です。通常の宝箱をファームする間は、上部の<em>デフォルト時間 (分)</em>を14に設定します。</li>
                        <li>通常の宝箱が満タンになったら、時間を<strong>12分</strong>に変更し、<strong>ボスの宝箱</strong>をローテーションします。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>🗺️ マップの選択</h4>
                    <ul>
                        <li><em>新しい宝箱を追加</em>をクリックして、ファームしたい宝箱のレベルを追加します。</li>
                        <li>複数のフェーズが同じ%を持つ場合、サイトはウェーブ数が少なく、モンスターの体力が低い（フェーズが短く、敵が弱い）ものを優先します。</li>
                        <li>別のフェーズでファームしたい場合は、メニューから手動でマップを変更できます。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>📈 ドロップ率の計算（ルーンボーナス）</h4>
                    <ul>
                        <li>マップに表示されている割合は、ルーンのボーナス適用前の<strong>フェーズの基本ドロップ率</strong>です。</li>
                        <li>この%にボスの宝箱ルーンボーナスが<strong>乗算</strong>されます。</li>
                        <li><strong>例：</strong>ドロップ率15%のマップと、+300%のボス宝箱倍率を持つルーン — ゲームはフェーズの15%の上にこの+300%を適用します（<code>15% × 4 = 60% の実際の確率</code>）。</li>
                        <li>フェーズの%とルーンボーナスが高いほど、宝箱がドロップする実際の確率が高くなります。</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h4>⚔️ 実践的なローテーション例（Lv 50, 40, 30の宝箱）</h4>
                    <ol>
                        <li>サイトに3つの宝箱（Lv 50、Lv 40、Lv 30）を追加します。</li>
                        <li>マップ（例：Lv 50）に入り、宝箱がドロップするまでファームします。</li>
                        <li>ドロップしたら、<strong>▶ 宝箱ドロップ</strong>をクリックします — そのレベルのタイマーがカウントを開始します。</li>
                        <li>タイマーがアクティブな間、そのレベルの別の宝箱がドロップする<strong>確率は0%</strong>です。この時間を利用して別のマップ（例：Lv 40 または Lv 30）に移動し、異なるレベルをファームします。</li>
                        <li>タイマーが終了（0:00）したら、そのマップに戻り、次のドロップを試みます。</li>
                        <li><strong>結果：</strong>このようにして、バックグラウンドでタイマーを走らせながらレベルを交互に切り替えることで、同じ期間内にアイテムを最大化できます。</li>
                    </ol>
                </div>`
    }
};

let currentLang = localStorage.getItem('tbh_lang') || 'en';
let isLegendOpen = true;

function toggleLegend() {
    const cols = document.getElementById('legend-columns');
    const btn = document.getElementById('btn-toggle-legend');
    
    isLegendOpen = !isLegendOpen;
    
    if (isLegendOpen) {
        cols.style.display = 'flex';
        btn.textContent = translations[currentLang].hideLegend || 'Esconder';
    } else {
        cols.style.display = 'none';
        btn.textContent = translations[currentLang].showLegend || 'Mostrar';
    }
}




function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('tbh_lang', lang);
    document.documentElement.lang = lang;
    
    document.getElementById('title').textContent = translations[lang].title;
    document.getElementById('subtitle').textContent = translations[lang].subtitle;
    document.getElementById('label-default-duration').textContent = translations[lang].defaultDuration;
    document.getElementById('btn-add-chest').innerHTML = `<span class="icon">+</span> ${translations[lang].addChest}`;
    
    const guideTitle = document.getElementById('guide-title');
    if (guideTitle) guideTitle.textContent = translations[lang].guideTitle;
    
    const guideSubtitle = document.getElementById('guide-subtitle');
    if (guideSubtitle) guideSubtitle.textContent = translations[lang].guideSubtitle;
    
    const guideContent = document.getElementById('guide-content');
    if (guideContent) guideContent.innerHTML = translations[lang].guideContent;

    const btnAddRoute = document.getElementById('btn-add-route');
    if (btnAddRoute) {
        btnAddRoute.innerHTML = `<span class="icon">⚡</span> ${translations[lang].addRoute}`;
    }
    
    const legendTitle = document.getElementById('legend-title');
    if (legendTitle) legendTitle.textContent = translations[lang].legendTitle;
    
    const legendSubtitle = document.getElementById('legend-subtitle');
    if (legendSubtitle) legendSubtitle.innerHTML = translations[lang].legendSubtitle;
    
    const btnToggle = document.getElementById('btn-toggle-legend');
    if (btnToggle) {
        btnToggle.textContent = isLegendOpen ? translations[lang].hideLegend : translations[lang].showLegend;
    }
    
    document.querySelectorAll('.legend-diff').forEach(el => {
        const diffType = el.getAttribute('data-diff');
        if (diffType === 'normal') el.textContent = translations[lang].diffNormal;
        else if (diffType === 'nightmare') el.textContent = translations[lang].diffNightmare;
        else if (diffType === 'hell') el.textContent = translations[lang].diffHell;
        else if (diffType === 'torment') el.textContent = translations[lang].diffTorment;
    });
    
    document.querySelectorAll('option[data-act="1"]').forEach(opt => opt.textContent = translations[lang].act1);
    document.querySelectorAll('option[data-act="2"]').forEach(opt => opt.textContent = translations[lang].act2);
    document.querySelectorAll('option[data-act="3"]').forEach(opt => opt.textContent = translations[lang].act3);
    
    // update farm optimizer filters
    if (document.getElementById('btn-act-1')) {
        document.getElementById('btn-act-1').textContent = translations[lang].act1;
        document.getElementById('btn-act-2').textContent = translations[lang].act2;
        document.getElementById('btn-act-3').textContent = translations[lang].act3;
        // set the label prefix to the first word of act1
        const prefix = translations[lang].act1.split(' ')[0].toUpperCase();
        document.getElementById('label-act-filter').textContent = prefix;
    }
    
    const starts = document.querySelectorAll('.btn-start');
    starts.forEach(btn => {
        if (!btn.disabled) btn.textContent = translations[lang].start;
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[lang][key]) {
            el.title = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    if (typeof calculateFarmAll === 'function' && document.getElementById('calc-rows-container')) {
        calculateFarmAll();
    }
    
    // Re-render analytics if we are in the analytics tab so the detailed log HTML is translated
    if (document.getElementById('view-analytics') && document.getElementById('view-analytics').classList.contains('active')) {
        if (typeof renderAnalytics === 'function') renderAnalytics();
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('main-sidebar');
    const toggleBtn = document.getElementById('btn-sidebar-toggle');
    sidebar.classList.toggle('collapsed');
    
    if (sidebar.classList.contains('collapsed')) {
        toggleBtn.textContent = '▶';
    } else {
        toggleBtn.textContent = '◀';
    }
}

// Array de fases (temporário até você fornecer as porcentagens novamente)
const phasesByAct = {
    'Ato 1': [
        '1-1 Pasture', '1-2 Shadow Meadow', '1-3 Wasteland', '1-4 Eerie Canyon',
        '1-5 Burning Village Entrance', '1-6 Rumstreet Square', '1-7 City Outskirts',
        '1-8 Cemetery', '1-9 Cursed Land'
    ],
    'Ato 2': [
        '2-1 Oasis Road', '2-2 Sandstorm Valley', '2-3 Desert Underground Cave',
        '2-4 Bug Nest', '2-5 Scorching Dunes', '2-6 Sunset Ruins',
        '2-7 Midnight Sands', '2-8 Sacred Tomb', '2-9 Pharaoh\'s Crypt'
    ],
    'Ato 3': [
        '3-1 Snowbound Outpost', '3-2 Frozen Battlefield', '3-3 Glacial Cave Entrance',
        '3-4 Frozen Glacier Cavern', '3-5 Hell Gate', '3-6 Burning Ravine',
        '3-7 Plains of Torment', '3-8 Citadel of Ruin', '3-9 Core of the Abyss'
    ]
};

function updatePhases(actSelect) {
    const row = actSelect.closest('.timer-row');
    const phaseSelect = row.querySelector('.phase-select');
    const selectedAct = actSelect.value;
    
    const phases = phasesByAct[selectedAct] || phasesByAct['Ato 1'];
    
    phaseSelect.innerHTML = '';
    phases.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p;
        phaseSelect.appendChild(opt);
    });
}

function addTimer(act, difficulty, phase) {
    if (typeof act !== 'string') act = 'Ato 1';
    if (typeof difficulty !== 'string') difficulty = 'Normal';
    if (typeof phase !== 'string') phase = '1-1 Pasture';

    const container = document.getElementById('timers-container');
    const row = document.createElement('div');
    row.className = 'timer-row glass-panel';

    row.innerHTML = `
        <select onchange="updatePhases(this); if(typeof saveData==='function') saveData();">
            <option value="Ato 1" data-act="1">${translations[currentLang].act1}</option>
            <option value="Ato 2" data-act="2">${translations[currentLang].act2}</option>
            <option value="Ato 3" data-act="3">${translations[currentLang].act3}</option>
        </select>
        <select onchange="if(typeof saveData==='function') saveData();">
            <option>Normal</option>
            <option>Nightmare</option>
            <option>Hell</option>
            <option>Torment</option>
        </select>
        <select class="phase-select" onchange="if(typeof saveData==='function') saveData();">
        </select>
        <div class="display">--:--</div>
        <div class="timer-controls">
            <button class="btn btn-start" onclick="startTimer(this)">${translations[currentLang].start}</button>
            <button class="btn btn-reset" onclick="resetTimer(this)">${translations[currentLang].reset}</button>
            <button class="btn btn-delete" onclick="this.closest('.timer-row').remove(); if(typeof saveData==='function') saveData();">${translations[currentLang].delete}</button>
        </div>
    `;
    
    const selects = row.querySelectorAll('select');
    if (selects.length >= 3) {
        selects[0].value = act;
        selects[1].value = difficulty;
        
        // Popula as fases com base no ato selecionado
        updatePhases(selects[0]);
        
        // Tenta definir a fase (se existir nas opções)
        selects[2].value = phase;
    }
    
    container.appendChild(row);
    if(typeof saveData === 'function') saveData();
}

function addStandardRoute() {
    const route = [
        { act: 'Ato 1', diff: 'Normal', phase: '1-1 Pasture' },
        { act: 'Ato 1', diff: 'Normal', phase: '1-4 Eerie Canyon' },
        { act: 'Ato 1', diff: 'Normal', phase: '1-8 Cemetery' },
        { act: 'Ato 2', diff: 'Normal', phase: '2-3 Desert Underground Cave' },
        { act: 'Ato 2', diff: 'Normal', phase: '2-8 Sacred Tomb' },
        { act: 'Ato 3', diff: 'Normal', phase: '3-8 Citadel of Ruin' },
        { act: 'Ato 1', diff: 'Nightmare', phase: '1-9 Cursed Land' },
        { act: 'Ato 3', diff: 'Nightmare', phase: '3-5 Hell Gate' },
        { act: 'Ato 2', diff: 'Hell', phase: '2-5 Scorching Dunes' },
        { act: 'Ato 1', diff: 'Torment', phase: '1-3 Wasteland' }
    ];
    
    route.forEach(r => addTimer(r.act, r.diff, r.phase));
    if(typeof saveData === 'function') saveData();
}

let audioCtx;
let isAudioEnabled = localStorage.getItem('tbh_audio') !== 'false';

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playAlertSound(isTest = false) {
    if (!isAudioEnabled && !isTest) return;
    try {
        initAudio();
        const volumeSlider = document.getElementById('volume-slider');
        let vol = 50;
        if (volumeSlider) {
            vol = parseInt(volumeSlider.value) || 0;
            localStorage.setItem('tbh_audio_volume', vol);
        } else {
            vol = parseInt(localStorage.getItem('tbh_audio_volume')) || 50;
        }
        const maxGain = (vol / 100) * 0.2; // 0.2 is the base loud gain

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(maxGain, audioCtx.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
        console.warn('Audio play failed', e);
    }
}

function updatePageTitle() {
    const readyCount = document.querySelectorAll('#timers-container .display.alert').length;
    if (readyCount > 0) {
        document.title = `(${readyCount}) Baú Pronto! - TaskBar Hero`;
    } else {
        document.title = 'TaskBar Hero Companion';
    }
}

function toggleAudio() {
    isAudioEnabled = !isAudioEnabled;
    localStorage.setItem('tbh_audio', isAudioEnabled);
    const btn = document.getElementById('btn-toggle-audio');
    if (btn) btn.innerHTML = isAudioEnabled ? '🔊 Som: ON' : '🔇 Som: OFF';
    if (isAudioEnabled) initAudio();
}

function logChestCollected(btn) {
    const today = new Date().toISOString().split('T')[0];
    let analytics = {};
    let detailedLog = [];
    try {
        analytics = JSON.parse(localStorage.getItem('tbh_analytics')) || {};
        detailedLog = JSON.parse(localStorage.getItem('tbh_detailed_analytics')) || [];
    } catch (e) {}
    
    analytics[today] = (analytics[today] || 0) + 1;
    localStorage.setItem('tbh_analytics', JSON.stringify(analytics));
    
    if (btn) {
        const row = btn.closest('.timer-row');
        if (row) {
            const selects = row.querySelectorAll('select');
            if (selects.length >= 3) {
                detailedLog.push({
                    date: new Date().toISOString(),
                    act: selects[0].value,
                    diff: selects[1].value,
                    phase: selects[2].value
                });
                localStorage.setItem('tbh_detailed_analytics', JSON.stringify(detailedLog));
            }
        }
    }
    
    if (typeof renderAnalytics === 'function') renderAnalytics();
}

function startTimer(btn) {
    const row = btn.closest('.timer-row');
    const display = row.querySelector('.display');
    display.classList.remove('alert');
    row.dataset.alertPlayed = 'false';
    updatePageTitle();
    
    // Log chest colletion for analytics
    logChestCollected(btn);

    // Adicione a declaração da variável pegando o valor do input:
    let timeRemaining = Math.floor(parseFloat(document.getElementById('default-duration').value || 14) * 60);

    const updateDisplay = () => {
        const m = Math.floor(timeRemaining / 60);
        const s = timeRemaining % 60;

        // Formata para manter sempre duas casas decimais (ex: 05:02)
        display.textContent = `${m}:${s.toString().padStart(2, '0')}`;

        if (timeRemaining <= 0) {
            clearInterval(row.dataset.interval);
            display.classList.add('alert');
            display.textContent = "0:00";
            
            if (row.dataset.alertPlayed !== 'true') {
                row.dataset.alertPlayed = 'true';
                playAlertSound();
            }
            updatePageTitle();
        }
        timeRemaining--;
    };

    // Executa imediatamente a primeira vez e depois define o loop de 1 em 1 segundo
    if(row.dataset.interval) clearInterval(row.dataset.interval);
    updateDisplay();
    row.dataset.interval = setInterval(updateDisplay, 1000);
}

function resetTimer(btn) {
    const row = btn.closest('.timer-row');
    // Para o cronômetro daquela linha específica
    clearInterval(row.dataset.interval);

    const display = row.querySelector('.display');
    display.textContent = "--:--";
    display.classList.remove('alert');
    row.dataset.alertPlayed = 'false';
    updatePageTitle();
}

/* ==========================================================
   Farm Optimizer Logic
   ========================================================== */

let currentFilters = { diff: 'All', act: 'All' };
let currentSort = { col: 'exphp', asc: false };

function toggleSort(col) {
    if (currentSort.col === col) {
        currentSort.asc = !currentSort.asc;
    } else {
        currentSort.col = col;
        currentSort.asc = false;
    }
    
    document.querySelectorAll('.sort-icon').forEach(el => {
        el.textContent = '⇕';
        el.style.opacity = '0.3';
    });
    const icon = document.getElementById('sort-' + col);
    if (icon) {
        icon.textContent = currentSort.asc ? '▲' : '▼';
        icon.style.opacity = '1';
    }
    
    renderFarmTable();
}

const farmData = [
    // Act 1 Normal
    { act: 'Ato 1', diff: 'Normal', num: '1-8', name: 'Cemetery', lv: 10, waves: 13, hp: '3.4K', exp: '2697', gold: '580', exphp: '0.7969' },
    { act: 'Ato 1', diff: 'Normal', num: '1-9', name: 'Cursed Land', lv: 11, waves: 13, hp: '8.1K', exp: '5981', gold: '1007', exphp: '0.7389' },
    { act: 'Ato 1', diff: 'Normal', num: '1-7', name: 'City Outskirts', lv: 8, waves: 12, hp: '2.1K', exp: '1511', gold: '356', exphp: '0.7171' },
    { act: 'Ato 1', diff: 'Normal', num: '1-5', name: 'Burning Village Entrance', lv: 6, waves: 12, hp: '1.5K', exp: '739', gold: '339', exphp: '0.4777' },
    { act: 'Ato 1', diff: 'Normal', num: '1-4', name: 'Eerie Canyon', lv: 5, waves: 12, hp: '679', exp: '298', gold: '197', exphp: '0.4385' },
    { act: 'Ato 1', diff: 'Normal', num: '1-6', name: 'Rumstreet Square', lv: 7, waves: 12, hp: '3.3K', exp: '1170', gold: '463', exphp: '0.3511' },
    { act: 'Ato 1', diff: 'Normal', num: '1-1', name: 'Pasture', lv: 1, waves: 10, hp: '56', exp: '16', gold: '14', exphp: '0.2768' },
    { act: 'Ato 1', diff: 'Normal', num: '1-3', name: 'Wasteland', lv: 3, waves: 11, hp: '314', exp: '79', gold: '99', exphp: '0.2516' },
    { act: 'Ato 1', diff: 'Normal', num: '1-2', name: 'Shadow Meadow', lv: 2, waves: 11, hp: '204', exp: '46', gold: '50', exphp: '0.2239' },
    // Act 1 Nightmare
    { act: 'Ato 1', diff: 'Nightmare', num: '1-3', name: 'Wasteland', lv: 35, waves: 20, hp: '276K', exp: '237 770', gold: '14 501', exphp: '0.8623' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-2', name: 'Shadow Meadow', lv: 34, waves: 20, hp: '292K', exp: '219 150', gold: '12 352', exphp: '0.7504' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-4', name: 'Eerie Canyon', lv: 35, waves: 21, hp: '408K', exp: '272 569', gold: '15 216', exphp: '0.6678' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-5', name: 'Burning Village Entrance', lv: 36, waves: 21, hp: '587K', exp: '363 813', gold: '20 233', exphp: '0.6196' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-8', name: 'Cemetery', lv: 39, waves: 21, hp: '602K', exp: '369 918', gold: '21 005', exphp: '0.6149' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-1', name: 'Pasture', lv: 33, waves: 20, hp: '301K', exp: '182 120', gold: '10 192', exphp: '0.6059' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-7', name: 'City Outskirts', lv: 38, waves: 21, hp: '456K', exp: '262 068', gold: '15 233', exphp: '0.5746' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-9', name: 'Cursed Land', lv: 40, waves: 22, hp: '1.2M', exp: '559 362', gold: '30 766', exphp: '0.4806' },
    { act: 'Ato 1', diff: 'Nightmare', num: '1-6', name: 'Rumstreet Square', lv: 37, waves: 21, hp: '1.0M', exp: '451 836', gold: '24 488', exphp: '0.4314' },
    // Act 1 Hell
    { act: 'Ato 1', diff: 'Hell', num: '1-3', name: 'Wasteland', lv: 55, waves: 25, hp: '1.4M', exp: '1 164 789', gold: '66 066', exphp: '0.8535' },
    { act: 'Ato 1', diff: 'Hell', num: '1-2', name: 'Shadow Meadow', lv: 54, waves: 24, hp: '1.6M', exp: '1 170 450', gold: '60 855', exphp: '0.7379' },
    { act: 'Ato 1', diff: 'Hell', num: '1-4', name: 'Eerie Canyon', lv: 56, waves: 25, hp: '2.0M', exp: '1 328 008', gold: '68 707', exphp: '0.6560' },
    { act: 'Ato 1', diff: 'Hell', num: '1-5', name: 'Burning Village Entrance', lv: 57, waves: 25, hp: '2.6M', exp: '1 584 403', gold: '82 004', exphp: '0.6153' },
    { act: 'Ato 1', diff: 'Hell', num: '1-8', name: 'Cemetery', lv: 59, waves: 25, hp: '2.3M', exp: '1 406 488', gold: '75 698', exphp: '0.6091' },
    { act: 'Ato 1', diff: 'Hell', num: '1-1', name: 'Pasture', lv: 53, waves: 24, hp: '1.7M', exp: '989 604', gold: '51 065', exphp: '0.5930' },
    { act: 'Ato 1', diff: 'Hell', num: '1-7', name: 'City Outskirts', lv: 59, waves: 25, hp: '1.9M', exp: '1 055 593', gold: '57 977', exphp: '0.5699' },
    { act: 'Ato 1', diff: 'Hell', num: '1-9', name: 'Cursed Land', lv: 60, waves: 25, hp: '4.1M', exp: '1 981 588', gold: '103 769', exphp: '0.4787' },
    { act: 'Ato 1', diff: 'Hell', num: '1-6', name: 'Rumstreet Square', lv: 58, waves: 25, hp: '4.5M', exp: '1 890 567', gold: '96 458', exphp: '0.4247' },
    // Act 1 Torment
    { act: 'Ato 1', diff: 'Torment', num: '1-3', name: 'Wasteland', lv: 80, waves: 29, hp: '4.4M', exp: '3 710 290', gold: '205 871', exphp: '0.8468' },
    { act: 'Ato 1', diff: 'Torment', num: '1-2', name: 'Shadow Meadow', lv: 79, waves: 29, hp: '5.4M', exp: '3 943 012', gold: '200 167', exphp: '0.7301' },
    { act: 'Ato 1', diff: 'Torment', num: '1-4', name: 'Eerie Canyon', lv: 81, waves: 29, hp: '6.4M', exp: '4 173 800', gold: '211 409', exphp: '0.6492' },
    { act: 'Ato 1', diff: 'Torment', num: '1-5', name: 'Burning Village Entrance', lv: 82, waves: 29, hp: '8.0M', exp: '4 918 933', gold: '249 394', exphp: '0.6128' },
    { act: 'Ato 1', diff: 'Torment', num: '1-8', name: 'Cemetery', lv: 84, waves: 29, hp: '6.9M', exp: '4 204 031', gold: '222 346', exphp: '0.6053' },
    { act: 'Ato 1', diff: 'Torment', num: '1-1', name: 'Pasture', lv: 78, waves: 29, hp: '5.7M', exp: '3 363 833', gold: '169 729', exphp: '0.5857' },
    { act: 'Ato 1', diff: 'Torment', num: '1-7', name: 'City Outskirts', lv: 84, waves: 29, hp: '5.5M', exp: '3 145 356', gold: '170 052', exphp: '0.5671' },
    { act: 'Ato 1', diff: 'Torment', num: '1-9', name: 'Cursed Land', lv: 85, waves: 29, hp: '12M', exp: '5 841 800', gold: '301 130', exphp: '0.4778' },
    { act: 'Ato 1', diff: 'Torment', num: '1-6', name: 'Rumstreet Square', lv: 83, waves: 29, hp: '14M', exp: '5 752 464', gold: '288 821', exphp: '0.4207' },
    // Act 2 Normal
    { act: 'Ato 2', diff: 'Normal', num: '2-1', name: 'Oasis Road', lv: 13, waves: 14, hp: '9.3K', exp: '7443', gold: '911', exphp: '0.8045' },
    { act: 'Ato 2', diff: 'Normal', num: '2-2', name: 'Sandstorm Valley', lv: 14, waves: 14, hp: '13K', exp: '10 024', gold: '1213', exphp: '0.7454' },
    { act: 'Ato 2', diff: 'Normal', num: '2-5', name: 'Scorching Dunes', lv: 17, waves: 15, hp: '26K', exp: '15 344', gold: '1342', exphp: '0.5814' },
    { act: 'Ato 2', diff: 'Normal', num: '2-4', name: 'Bug Nest', lv: 16, waves: 15, hp: '28K', exp: '15 130', gold: '1444', exphp: '0.5314' },
    { act: 'Ato 2', diff: 'Normal', num: '2-3', name: 'Desert Underground Cave', lv: 15, waves: 14, hp: '22K', exp: '11 742', gold: '1266', exphp: '0.5291' },
    { act: 'Ato 2', diff: 'Normal', num: '2-6', name: 'Sunset Ruins', lv: 18, waves: 15, hp: '68K', exp: '35 242', gold: '2593', exphp: '0.5178' },
    { act: 'Ato 2', diff: 'Normal', num: '2-7', name: 'Midnight Sands', lv: 19, waves: 15, hp: '89K', exp: '35 572', gold: '2645', exphp: '0.3990' },
    { act: 'Ato 2', diff: 'Normal', num: '2-8', name: 'Sacred Tomb', lv: 20, waves: 16, hp: '80K', exp: '30 556', gold: '2160', exphp: '0.3816' },
    { act: 'Ato 2', diff: 'Normal', num: '2-9', name: "Pharaoh's Crypt", lv: 21, waves: 16, hp: '158K', exp: '58 580', gold: '3893', exphp: '0.3706' },
    // Act 3 Normal
    { act: 'Ato 3', diff: 'Normal', num: '3-8', name: 'Citadel of Ruin', lv: 30, waves: 18, hp: '380K', exp: '279 857', gold: '16 044', exphp: '0.7365' },
    { act: 'Ato 3', diff: 'Normal', num: '3-9', name: 'Core of the Abyss', lv: 31, waves: 18, hp: '465K', exp: '296 958', gold: '16 072', exphp: '0.6392' },
    { act: 'Ato 3', diff: 'Normal', num: '3-1', name: 'Snowbound Outpost', lv: 23, waves: 16, hp: '96K', exp: '50 059', gold: '2942', exphp: '0.5198' },
    { act: 'Ato 3', diff: 'Normal', num: '3-6', name: 'Burning Ravine', lv: 28, waves: 17, hp: '395K', exp: '176 363', gold: '9121', exphp: '0.4462' },
    { act: 'Ato 3', diff: 'Normal', num: '3-7', name: 'Plains of Torment', lv: 29, waves: 17, hp: '386K', exp: '171 368', gold: '9609', exphp: '0.4444' },
    { act: 'Ato 3', diff: 'Normal', num: '3-2', name: 'Frozen Battlefield', lv: 24, waves: 16, hp: '151K', exp: '44 816', gold: '3122', exphp: '0.2973' },
    { act: 'Ato 3', diff: 'Normal', num: '3-3', name: 'Glacial Cave Entrance', lv: 25, waves: 17, hp: '207K', exp: '56 309', gold: '4297', exphp: '0.2715' },
    { act: 'Ato 3', diff: 'Normal', num: '3-5', name: 'Hell Gate', lv: 27, waves: 17, hp: '291K', exp: '69 831', gold: '4626', exphp: '0.2398' },
    { act: 'Ato 3', diff: 'Normal', num: '3-4', name: 'Frozen Glacier Cavern', lv: 26, waves: 17, hp: '324K', exp: '59 357', gold: '4586', exphp: '0.1832' },
    // Act 2 Nightmare
    { act: 'Ato 2', diff: 'Nightmare', num: '2-2', name: 'Sandstorm Valley', lv: 41, waves: 22, hp: '841K', exp: '533 392', gold: '28 825', exphp: '0.6342' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-1', name: 'Oasis Road', lv: 41, waves: 22, hp: '727K', exp: '435 396', gold: '23 235', exphp: '0.5993' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-5', name: 'Scorching Dunes', lv: 43, waves: 22, hp: '843K', exp: '457 841', gold: '24 443', exphp: '0.5434' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-4', name: 'Bug Nest', lv: 42, waves: 22, hp: '1.1M', exp: '516 648', gold: '27 710', exphp: '0.4697' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-3', name: 'Desert Underground Cave', lv: 42, waves: 22, hp: '1.1M', exp: '519 365', gold: '28 668', exphp: '0.4597' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-6', name: 'Sunset Ruins', lv: 43, waves: 22, hp: '1.6M', exp: '699 465', gold: '36 802', exphp: '0.4355' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-8', name: 'Sacred Tomb', lv: 44, waves: 22, hp: '1.5M', exp: '574 840', gold: '30 534', exphp: '0.3779' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-7', name: 'Midnight Sands', lv: 44, waves: 22, hp: '2.0M', exp: '717 045', gold: '37 037', exphp: '0.3663' },
    { act: 'Ato 2', diff: 'Nightmare', num: '2-9', name: "Pharaoh's Crypt", lv: 45, waves: 23, hp: '2.7M', exp: '940 346', gold: '49 682', exphp: '0.3482' },
    // Act 3 Nightmare
    { act: 'Ato 3', diff: 'Nightmare', num: '3-8', name: 'Citadel of Ruin', lv: 51, waves: 23, hp: '2.7M', exp: '1 921 344', gold: '100 695', exphp: '0.7085' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-9', name: 'Core of the Abyss', lv: 52, waves: 23, hp: '3.1M', exp: '1 976 633', gold: '102 931', exphp: '0.6396' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-1', name: 'Snowbound Outpost', lv: 46, waves: 23, hp: '1.4M', exp: '613 768', gold: '32 159', exphp: '0.4453' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-6', name: 'Burning Ravine', lv: 50, waves: 23, hp: '3.1M', exp: '1 273 497', gold: '63 799', exphp: '0.4125' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-7', name: 'Plains of Torment', lv: 51, waves: 23, hp: '3.2M', exp: '1 125 011', gold: '59 057', exphp: '0.3513' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-3', name: 'Glacial Cave Entrance', lv: 48, waves: 23, hp: '2.2M', exp: '516 194', gold: '36 161', exphp: '0.2367' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-2', name: 'Frozen Battlefield', lv: 47, waves: 23, hp: '3.1M', exp: '648 988', gold: '37 354', exphp: '0.2090' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-5', name: 'Hell Gate', lv: 50, waves: 23, hp: '2.9M', exp: '563 858', gold: '36 213', exphp: '0.1931' },
    { act: 'Ato 3', diff: 'Nightmare', num: '3-4', name: 'Frozen Glacier Cavern', lv: 49, waves: 23, hp: '3.2M', exp: '516 764', gold: '37 392', exphp: '0.1608' },
    // Act 2 Hell
    { act: 'Ato 2', diff: 'Hell', num: '2-2', name: 'Sandstorm Valley', lv: 62, waves: 26, hp: '3.2M', exp: '2 004 248', gold: '103 096', exphp: '0.6249' },
    { act: 'Ato 2', diff: 'Hell', num: '2-1', name: 'Oasis Road', lv: 61, waves: 26, hp: '2.7M', exp: '1 565 190', gold: '79 907', exphp: '0.5900' },
    { act: 'Ato 2', diff: 'Hell', num: '2-5', name: 'Scorching Dunes', lv: 65, waves: 26, hp: '3.2M', exp: '1 720 981', gold: '88 032', exphp: '0.5461' },
    { act: 'Ato 2', diff: 'Hell', num: '2-4', name: 'Bug Nest', lv: 64, waves: 26, hp: '4.2M', exp: '2 244 311', gold: '115 054', exphp: '0.5302' },
    { act: 'Ato 2', diff: 'Hell', num: '2-3', name: 'Desert Underground Cave', lv: 63, waves: 26, hp: '4.1M', exp: '1 917 335', gold: '100 883', exphp: '0.4696' },
    { act: 'Ato 2', diff: 'Hell', num: '2-8', name: 'Sacred Tomb', lv: 68, waves: 26, hp: '6.0M', exp: '2 661 217', gold: '135 806', exphp: '0.4462' },
    { act: 'Ato 2', diff: 'Hell', num: '2-6', name: 'Sunset Ruins', lv: 66, waves: 26, hp: '6.0M', exp: '2 642 528', gold: '133 632', exphp: '0.4392' },
    { act: 'Ato 2', diff: 'Hell', num: '2-7', name: 'Midnight Sands', lv: 67, waves: 26, hp: '7.2M', exp: '3 040 696', gold: '151 932', exphp: '0.4217' },
    { act: 'Ato 2', diff: 'Hell', num: '2-9', name: "Pharaoh's Crypt", lv: 69, waves: 26, hp: '9.7M', exp: '3 408 104', gold: '173 234', exphp: '0.3512' },
    // Act 3 Hell
    { act: 'Ato 3', diff: 'Hell', num: '3-9', name: 'Core of the Abyss', lv: 77, waves: 27, hp: '9.9M', exp: '6 737 764', gold: '341 801', exphp: '0.6819' },
    { act: 'Ato 3', diff: 'Hell', num: '3-8', name: 'Citadel of Ruin', lv: 76, waves: 27, hp: '9.9M', exp: '6 673 679', gold: '339 759', exphp: '0.6747' },
    { act: 'Ato 3', diff: 'Hell', num: '3-1', name: 'Snowbound Outpost', lv: 70, waves: 27, hp: '5.2M', exp: '2 235 912', gold: '113 190', exphp: '0.4305' },
    { act: 'Ato 3', diff: 'Hell', num: '3-6', name: 'Burning Ravine', lv: 75, waves: 27, hp: '11M', exp: '4 624 921', gold: '226 330', exphp: '0.4122' },
    { act: 'Ato 3', diff: 'Hell', num: '3-7', name: 'Plains of Torment', lv: 76, waves: 27, hp: '12M', exp: '4 830 175', gold: '246 401', exphp: '0.4082' },
    { act: 'Ato 3', diff: 'Hell', num: '3-3', name: 'Glacial Cave Entrance', lv: 72, waves: 27, hp: '7.7M', exp: '1 773 576', gold: '122 481', exphp: '0.2309' },
    { act: 'Ato 3', diff: 'Hell', num: '3-2', name: 'Frozen Battlefield', lv: 71, waves: 27, hp: '12M', exp: '2 340 631', gold: '130 890', exphp: '0.1974' },
    { act: 'Ato 3', diff: 'Hell', num: '3-5', name: 'Hell Gate', lv: 74, waves: 27, hp: '9.9M', exp: '1 889 522', gold: '119 757', exphp: '0.1905' },
    { act: 'Ato 3', diff: 'Hell', num: '3-4', name: 'Frozen Glacier Cavern', lv: 73, waves: 27, hp: '11M', exp: '1 758 240', gold: '125 102', exphp: '0.1585' },
    // Act 2 Torment
    { act: 'Ato 2', diff: 'Torment', num: '2-2', name: 'Sandstorm Valley', lv: 86, waves: 30, hp: '9.1M', exp: '5 623 880', gold: '284 759', exphp: '0.6194' },
    { act: 'Ato 2', diff: 'Torment', num: '2-1', name: 'Oasis Road', lv: 86, waves: 30, hp: '7.8M', exp: '4 533 452', gold: '228 070', exphp: '0.5842' },
    { act: 'Ato 2', diff: 'Torment', num: '2-5', name: 'Scorching Dunes', lv: 88, waves: 30, hp: '8.4M', exp: '4 515 134', gold: '228 048', exphp: '0.5400' },
    { act: 'Ato 2', diff: 'Torment', num: '2-4', name: 'Bug Nest', lv: 87, waves: 30, hp: '11M', exp: '5 996 101', gold: '303 233', exphp: '0.5298' },
    { act: 'Ato 2', diff: 'Torment', num: '2-3', name: 'Desert Underground Cave', lv: 87, waves: 30, hp: '11M', exp: '5 336 082', gold: '276 234', exphp: '0.4764' },
    { act: 'Ato 2', diff: 'Torment', num: '2-6', name: 'Sunset Ruins', lv: 88, waves: 30, hp: '16M', exp: '6 798 582', gold: '340 808', exphp: '0.4268' },
    { act: 'Ato 2', diff: 'Torment', num: '2-7', name: 'Midnight Sands', lv: 89, waves: 30, hp: '18M', exp: '7 652 267', gold: '378 065', exphp: '0.4190' },
    { act: 'Ato 2', diff: 'Torment', num: '2-8', name: 'Sacred Tomb', lv: 89, waves: 30, hp: '15M', exp: '5 536 560', gold: '279 382', exphp: '0.3806' },
    { act: 'Ato 2', diff: 'Torment', num: '2-9', name: "Pharaoh's Crypt", lv: 90, waves: 30, hp: '23M', exp: '8 218 613', gold: '414 001', exphp: '0.3499' },
    // Act 3 Torment
    { act: 'Ato 3', diff: 'Torment', num: '3-8', name: 'Citadel of Ruin', lv: 94, waves: 31, hp: '21M', exp: '14 300 189', gold: '722 939', exphp: '0.6973' },
    { act: 'Ato 3', diff: 'Torment', num: '3-9', name: 'Core of the Abyss', lv: 95, waves: 31, hp: '21M', exp: '14 396 303', gold: '725 995', exphp: '0.6890' },
    { act: 'Ato 3', diff: 'Torment', num: '3-7', name: 'Plains of Torment', lv: 94, waves: 31, hp: '21M', exp: '12 345 044', gold: '607 174', exphp: '0.5822' },
    { act: 'Ato 3', diff: 'Torment', num: '3-6', name: 'Burning Ravine', lv: 93, waves: 31, hp: '24M', exp: '10 831 727', gold: '532 657', exphp: '0.4577' },
    { act: 'Ato 3', diff: 'Torment', num: '3-1', name: 'Snowbound Outpost', lv: 91, waves: 31, hp: '12M', exp: '5 314 181', gold: '266 942', exphp: '0.4267' },
    { act: 'Ato 3', diff: 'Torment', num: '3-3', name: 'Glacial Cave Entrance', lv: 92, waves: 31, hp: '19M', exp: '6 240 936', gold: '372 336', exphp: '0.3368' },
    { act: 'Ato 3', diff: 'Torment', num: '3-5', name: 'Hell Gate', lv: 93, waves: 31, hp: '25M', exp: '5 673 939', gold: '342 741', exphp: '0.2266' },
    { act: 'Ato 3', diff: 'Torment', num: '3-2', name: 'Frozen Battlefield', lv: 91, waves: 31, hp: '28M', exp: '5 411 717', gold: '300 022', exphp: '0.1958' },
    { act: 'Ato 3', diff: 'Torment', num: '3-4', name: 'Frozen Glacier Cavern', lv: 92, waves: 31, hp: '25M', exp: '3 905 099', gold: '276 321', exphp: '0.1569' }
];

function switchTab(tabId) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    document.getElementById('view-' + tabId).classList.add('active');
    document.getElementById('nav-' + tabId).classList.add('active');
    
    if (tabId === 'farm-optimizer') {
        renderFarmTable();
    }
    if (tabId === 'analytics') {
        renderAnalytics();
    }
}

function setFilter(type, value) {
    currentFilters[type] = value;
    
    // Update active buttons visually
    document.querySelectorAll('.' + type + '-filter').forEach(btn => {
        if (btn.innerText.includes(value) || btn.innerText === value || btn.getAttribute('onclick').includes(value)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderFarmTable();
}

function renderFarmTable() {
    const tbody = document.getElementById('farm-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    const elExp = document.getElementById('global-exp-bonus');
    const elGold = document.getElementById('global-gold-bonus');
    
    const globalExpBonus = elExp ? (parseFloat(elExp.value) || 0) : 0;
    const globalGoldBonus = elGold ? (parseFloat(elGold.value) || 0) : 0;
    
    let filtered = farmData;
    if (currentFilters.diff !== 'All') {
        filtered = filtered.filter(row => row.diff === currentFilters.diff);
    }
    if (currentFilters.act !== 'All') {
        filtered = filtered.filter(row => row.act === currentFilters.act);
    }
    
    // Sort based on currentSort
    filtered.sort((a, b) => {
        let valA, valB;
        if (currentSort.col === 'lv') {
            valA = parseInt(a.lv);
            valB = parseInt(b.lv);
        } else {
            valA = parseFloat(String(a[currentSort.col]).replace(/\s+/g, ''));
            valB = parseFloat(String(b[currentSort.col]).replace(/\s+/g, ''));
        }
        
        if (valA < valB) return currentSort.asc ? -1 : 1;
        if (valA > valB) return currentSort.asc ? 1 : -1;
        return 0;
    });
    
    filtered.forEach((row, index) => {
        const diffClass = 'diff-' + row.diff.toLowerCase();
        
        const baseExp = parseFloat(String(row.exp).replace(/\s+/g, ''));
        const baseGold = parseFloat(String(row.gold).replace(/\s+/g, ''));
        const baseExpHp = parseFloat(String(row.exphp).replace(/\s+/g, ''));
        
        const finalExp = Math.round(baseExp * (1 + (globalExpBonus / 100)));
        const finalGold = Math.round(baseGold * (1 + (globalGoldBonus / 100)));
        const finalExpHp = (baseExpHp * (1 + (globalExpBonus / 100))).toFixed(4);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td class="td-stage-data">
                <span class="stage-num">${row.num}</span>
                <span class="stage-name">${row.name}</span>
                <span class="stage-diff ${diffClass}">${row.diff}</span>
            </td>
            <td>${row.lv}</td>
            <td>${row.waves}</td>
            <td>${row.hp}</td>
            <td class="val-exp">${finalExp.toLocaleString('pt-BR')}</td>
            <td class="val-gold">${finalGold.toLocaleString('pt-BR')}</td>
            <td class="val-exphp">${finalExpHp}</td>
        `;
        tbody.appendChild(tr);
    });
}

/* ==========================================================
   Farm Calculator Logic
   ========================================================== */

let calcRowCount = 0;

function addCalcRow() {
    if (calcRowCount >= 3) return;
    calcRowCount++;
    
    const container = document.getElementById('calc-rows-container');
    const row = document.createElement('div');
    row.className = 'calc-row';
    row.id = `calc-row-${calcRowCount}`;
    row.style = 'display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end; margin-bottom: 1rem;';
    
    row.innerHTML = `
        <div class="config-group" style="flex: 1; min-width: 80px;">
            <label data-i18n="calcLevel">${translations[currentLang].calcLevel}</label>
            <input type="number" id="calc-level-${calcRowCount}" value="1" min="1" style="width: 100%;">
        </div>
        <div class="config-group" style="flex: 1; min-width: 100px;">
            <label data-i18n="calcAct">${translations[currentLang].calcAct}</label>
            <select id="calc-act-${calcRowCount}" onchange="updateCalcPhases(${calcRowCount})" style="width: 100%;">
                <option value="Ato 1" data-i18n="optAct1">${translations[currentLang].optAct1}</option>
                <option value="Ato 2" data-i18n="optAct2">${translations[currentLang].optAct2}</option>
                <option value="Ato 3" data-i18n="optAct3">${translations[currentLang].optAct3}</option>
            </select>
        </div>
        <div class="config-group" style="flex: 1; min-width: 100px;">
            <label data-i18n="calcDiff">${translations[currentLang].calcDiff}</label>
            <select id="calc-diff-${calcRowCount}" onchange="updateCalcPhases(${calcRowCount})" style="width: 100%;">
                <option value="Normal" data-i18n="optNormal">${translations[currentLang].optNormal}</option>
                <option value="Nightmare" data-i18n="optNightmare">${translations[currentLang].optNightmare}</option>
                <option value="Hell" data-i18n="optHell">${translations[currentLang].optHell}</option>
                <option value="Torment" data-i18n="optTorment">${translations[currentLang].optTorment}</option>
            </select>
        </div>
        <div class="config-group" style="flex: 2; min-width: 150px;">
            <label data-i18n="calcPhase">${translations[currentLang].calcPhase}</label>
            <select id="calc-phase-${calcRowCount}" style="width: 100%;"></select>
        </div>
        <div class="config-group" style="flex: 1; min-width: 100px;">
            <label data-i18n="calcTime">${translations[currentLang].calcTime}</label>
            <input type="number" id="calc-time-${calcRowCount}" value="300" min="1" style="width: 100%;">
        </div>
        <div class="config-group" style="flex: 1; min-width: 100px;">
            <label data-i18n="calcMode">${translations[currentLang].calcMode}</label>
            <select id="calc-mode-${calcRowCount}" onchange="toggleOfflineFields(${calcRowCount})" style="width: 100%;">
                <option value="online" data-i18n="calcOnline">${translations[currentLang].calcOnline}</option>
                <option value="offline" data-i18n="calcOffline">${translations[currentLang].calcOffline}</option>
            </select>
        </div>
        <div id="offline-fields-${calcRowCount}" style="display: none; flex: 2; gap: 1rem; min-width: 200px;">
            <div class="config-group" style="flex: 1;">
                <label data-i18n="calcOffXp">${translations[currentLang].calcOffXp}</label>
                <input type="number" id="calc-offline-xp-${calcRowCount}" value="0" min="0" style="width: 100%;">
            </div>
            <div class="config-group" style="flex: 1;">
                <label data-i18n="calcOffGold">${translations[currentLang].calcOffGold}</label>
                <input type="number" id="calc-offline-gold-${calcRowCount}" value="0" min="0" style="width: 100%;">
            </div>
        </div>
        ${calcRowCount > 1 ? `<button class="btn btn-delete" onclick="removeCalcRow(${calcRowCount})">✕</button>` : `<div style="width: 38px"></div>`}
    `;
    
    container.appendChild(row);
    updateCalcPhases(calcRowCount);
    
    if (calcRowCount >= 3) {
        document.getElementById('btn-add-calc').style.display = 'none';
    }
    
    if (typeof saveData === 'function') saveData();
}

function removeCalcRow(id) {
    const row = document.getElementById(`calc-row-${id}`);
    if (row) row.remove();
    calcRowCount--;
    if (typeof saveData === 'function') saveData();
    document.getElementById('btn-add-calc').style.display = 'inline-block';
    
    // Atualiza os IDs para manter a consistência se necessário, mas podemos apenas re-calcular
    calculateFarmAll();
}

function toggleOfflineFields(id) {
    const mode = document.getElementById(`calc-mode-${id}`).value;
    const offlineFields = document.getElementById(`offline-fields-${id}`);
    if (offlineFields) {
        offlineFields.style.display = mode === 'offline' ? 'flex' : 'none';
    }
}

function updateCalcPhases(id) {
    const act = document.getElementById(`calc-act-${id}`).value;
    const diff = document.getElementById(`calc-diff-${id}`).value;
    const phaseSelect = document.getElementById(`calc-phase-${id}`);
    
    if (!phaseSelect) return;
    
    phaseSelect.innerHTML = '';
    const phases = farmData.filter(r => r.act === act && r.diff === diff);
    
    phases.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.num;
        opt.textContent = `${p.num} ${p.name}`;
        opt.dataset.exp = parseFloat(String(p.exp).replace(/\s+/g, ''));
        opt.dataset.gold = parseFloat(String(p.gold).replace(/\s+/g, ''));
        phaseSelect.appendChild(opt);
    });
}

function calculateFarmAll() {
    const resultsContainer = document.getElementById('calc-results-container');
    resultsContainer.innerHTML = '';
    
    const rows = document.getElementById('calc-rows-container').querySelectorAll('.calc-row');
    if (rows.length === 0) {
        resultsContainer.style.display = 'none';
        return;
    }
    
    resultsContainer.style.display = 'flex';
    
    let bestExp = 0;
    let bestGold = 0;
    const results = [];
    
    rows.forEach((row, index) => {
        const idMatch = row.id.match(/\d+/);
        if(!idMatch) return;
        const id = idMatch[0];
        
        const phaseSelect = document.getElementById(`calc-phase-${id}`);
        if (!phaseSelect || !phaseSelect.selectedOptions.length) return;
        
        const selectedOpt = phaseSelect.selectedOptions[0];
        const exp = parseFloat(selectedOpt.dataset.exp || 0);
        const gold = parseFloat(selectedOpt.dataset.gold || 0);
        const timeSec = parseFloat(document.getElementById(`calc-time-${id}`).value) || 1;
        
        const mode = document.getElementById(`calc-mode-${id}`).value;
        let offlineXp = 0;
        let offlineGold = 0;
        if (mode === 'offline') {
            offlineXp = parseFloat(document.getElementById(`calc-offline-xp-${id}`).value) || 0;
            offlineGold = parseFloat(document.getElementById(`calc-offline-gold-${id}`).value) || 0;
        }
        
        const globalExpBonus = parseFloat(document.getElementById('global-exp-bonus').value) || 0;
        const globalGoldBonus = parseFloat(document.getElementById('global-gold-bonus').value) || 0;
        
        const runsPerHour = 3600 / timeSec;
        const expPerHour = Math.round(exp * runsPerHour * (1 + (offlineXp / 100)) * (1 + (globalExpBonus / 100)));
        const goldPerHour = Math.round(gold * runsPerHour * (1 + (offlineGold / 100)) * (1 + (globalGoldBonus / 100)));
        
        if (expPerHour > bestExp) bestExp = expPerHour;
        if (goldPerHour > bestGold) bestGold = goldPerHour;
        
        results.push({
            id: id,
            name: selectedOpt.textContent,
            exp: expPerHour,
            gold: goldPerHour
        });
    });
    
    results.forEach((r, idx) => {
        const isBestExp = r.exp === bestExp && r.exp > 0;
        const isBestGold = r.gold === bestGold && r.gold > 0;
        
        const resDiv = document.createElement('div');
        resDiv.style = "display: flex; gap: 2rem; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 8px; flex-wrap: wrap;";
        resDiv.innerHTML = `
            <div style="min-width: 150px; font-weight: bold; color: var(--text-primary);"><span data-i18n="calcOption">${translations[currentLang].calcOption}</span> ${idx + 1}: ${r.name}</div>
            <div style="font-size: 1.1rem; color: ${isBestExp && results.length > 1 ? '#4ade80' : 'inherit'};">
                <strong>XP/Hr:</strong> <span class="val-exp">${r.exp.toLocaleString('pt-BR')}</span>
                ${isBestExp && results.length > 1 ? ` <span style="font-size: 0.8rem" data-i18n="calcBest">${translations[currentLang].calcBest}</span>` : ''}
            </div>
            <div style="font-size: 1.1rem; color: ${isBestGold && results.length > 1 ? '#facc15' : 'inherit'};">
                <strong>Gold/Hr:</strong> <span class="val-gold">${r.gold.toLocaleString('pt-BR')}</span>
                ${isBestGold && results.length > 1 ? ` <span style="font-size: 0.8rem" data-i18n="calcBest">${translations[currentLang].calcBest}</span>` : ''}
            </div>
        `;
        resultsContainer.appendChild(resDiv);
    });
}

const optTranslations = {
    "pt-BR": {
        "optTabTimers": "Cronômetros de Baús", "optTabOptimizer": "Otimizador de Farm",
        "optFilterDiff": "DIFICULDADE", "optFilterAct": "ATO", "optAll": "Todos",
        "optNormal": "Normal", "optNightmare": "Nightmare", "optHell": "Hell", "optTorment": "Torment",
        "optAct1": "Ato 1", "optAct2": "Ato 2", "optAct3": "Ato 3",
        "optThStage": "STAGE DATA", "optThLv": "LV", "optThWaves": "WAVES", "optThHp": "TOTAL HP",
        "optThExp": "EXP / CLEAR", "optThGold": "GOLD / CLEAR", "optThExpHp": "EXP / HP",
        "optSortStage": "Ordenar por Fase", "optSortExp": "Ordenar por EXP", "optSortGold": "Ordenar por Ouro", "optSortExpHp": "Ordenar por EXP/HP",
        "calcTitle": "Calculadora de Farm por Hora", "calcLevel": "Nível (Char)", "calcAct": "Ato", "calcDiff": "Dificuldade", "calcPhase": "Fase",
        "calcTime": "Tempo (seg)", "calcMode": "Modo", "calcOnline": "Online", "calcOffline": "Offline",
        "calcOffXp": "Offline XP (%)", "calcOffGold": "Offline Ouro (%)", "calcAddRow": "+ Comparar Outro Mapa",
        "calcBtnAll": "Calcular Todos", "calcOption": "Opção", "calcBest": "🏆 Melhor",
        "calcDisclaimer": "<em>* <strong>Aviso:</strong> Os resultados são valores estimados, visto que existem vários fatores que podem alterar esse valor. O cálculo online é baseado apenas no valor base do mapa, pois a calculadora ainda precisa ser ajustada no futuro para comportar todas as variações de runas do jogo.</em>",
        "optTabBackup": "Backup / Salvar", "backupTitle": "Gerenciamento de Dados", "backupDesc": "Exporte seus cronômetros, mapas salvos e configurações para um arquivo JSON e guarde com você. Se precisar trocar de navegador ou computador, basta importar esse arquivo.", "backupExport": "Exportar Backup (.json)", "backupImport": "Importar Backup (.json)", "backupNoData": "Nenhum dado encontrado para exportar.", "backupSuccessExport": "Backup exportado com sucesso!", "backupSuccessImport": "Backup importado com sucesso! Recarregando...", "backupErrorImport": "Erro ao importar arquivo. Verifique se o JSON é válido."
    },
    "en": {
        "optTabTimers": "Chest Timers", "optTabOptimizer": "Farm Optimizer",
        "optFilterDiff": "DIFFICULTY", "optFilterAct": "ACT", "optAll": "All",
        "optNormal": "Normal", "optNightmare": "Nightmare", "optHell": "Hell", "optTorment": "Torment",
        "optAct1": "Act 1", "optAct2": "Act 2", "optAct3": "Act 3",
        "optThStage": "STAGE DATA", "optThLv": "LV", "optThWaves": "WAVES", "optThHp": "TOTAL HP",
        "optThExp": "EXP / CLEAR", "optThGold": "GOLD / CLEAR", "optThExpHp": "EXP / HP",
        "optSortStage": "Sort by Stage", "optSortExp": "Sort by EXP", "optSortGold": "Sort by Gold", "optSortExpHp": "Sort by EXP/HP",
        "calcTitle": "Farm per Hour Calculator", "calcLevel": "Level (Char)", "calcAct": "Act", "calcDiff": "Difficulty", "calcPhase": "Phase",
        "calcTime": "Time (sec)", "calcMode": "Mode", "calcOnline": "Online", "calcOffline": "Offline",
        "calcOffXp": "Offline XP (%)", "calcOffGold": "Offline Gold (%)", "calcAddRow": "+ Compare Another Map",
        "calcBtnAll": "Calculate All", "calcOption": "Option", "calcBest": "🏆 Best",
        "calcDisclaimer": "<em>* <strong>Notice:</strong> Results are estimated values, as multiple factors can alter them. The online calculation is based strictly on the map base value, as the calculator still needs future adjustments to accommodate all rune variations in the game.</em>",
        "optTabBackup": "Backup / Save", "backupTitle": "Data Management", "backupDesc": "Export your timers, saved maps, and settings to a JSON file and keep it safe. If you need to switch browsers or computers, simply import this file.", "backupExport": "Export Backup (.json)", "backupImport": "Import Backup (.json)", "backupNoData": "No data found to export.", "backupSuccessExport": "Backup successfully exported!", "backupSuccessImport": "Backup successfully imported! Reloading...", "backupErrorImport": "Error importing file. Please make sure the JSON is valid."
    },
    "es": {
        "optTabTimers": "Temporizadores de Cofres", "optTabOptimizer": "Optimizador de Farmeo",
        "optFilterDiff": "DIFICULTAD", "optFilterAct": "ACTO", "optAll": "Todos",
        "optNormal": "Normal", "optNightmare": "Pesadilla", "optHell": "Infierno", "optTorment": "Tormento",
        "optAct1": "Acto 1", "optAct2": "Acto 2", "optAct3": "Acto 3",
        "optThStage": "FASE", "optThLv": "NIVEL", "optThWaves": "OLEADAS", "optThHp": "HP TOTAL",
        "optThExp": "EXP / RUN", "optThGold": "ORO / RUN", "optThExpHp": "EXP / HP",
        "optSortStage": "Ordenar por Fase", "optSortExp": "Ordenar por EXP", "optSortGold": "Ordenar por Oro", "optSortExpHp": "Ordenar por EXP/HP",
        "calcTitle": "Calculadora de Farmeo por Hora", "calcLevel": "Nivel (Char)", "calcAct": "Acto", "calcDiff": "Dificultad", "calcPhase": "Fase",
        "calcTime": "Tiempo (seg)", "calcMode": "Modo", "calcOnline": "Online", "calcOffline": "Offline",
        "calcOffXp": "Offline XP (%)", "calcOffGold": "Offline Oro (%)", "calcAddRow": "+ Comparar Otro Mapa",
        "calcBtnAll": "Calcular Todos", "calcOption": "Opción", "calcBest": "🏆 Mejor",
        "calcDisclaimer": "<em>* <strong>Aviso:</strong> Los resultados son valores estimados, ya que varios factores pueden alterarlos. El cálculo online se basa únicamente en el valor base del mapa, ya que la calculadora aún necesita ajustes en el futuro para admitir todas las variaciones de runas del juego.</em>",
        "optTabBackup": "Copia de seguridad / Guardar", "backupTitle": "Gestión de Datos", "backupDesc": "Exporte sus temporizadores, mapas guardados y configuraciones a un archivo JSON y guárdelo de forma segura. Si necesita cambiar de navegador o computadora, simplemente importe este archivo.", "backupExport": "Exportar Copia (.json)", "backupImport": "Importar Copia (.json)", "backupNoData": "No se encontraron datos para exportar.", "backupSuccessExport": "¡Copia de seguridad exportada con éxito!", "backupSuccessImport": "¡Copia de seguridad importada con éxito! Recargando...", "backupErrorImport": "Error al importar el archivo. Asegúrese de que el JSON sea válido."
    },
    "fr": {
        "optTabTimers": "Chronomètres de Coffres", "optTabOptimizer": "Optimiseur de Farm",
        "optFilterDiff": "DIFFICULTÉ", "optFilterAct": "ACTE", "optAll": "Tous",
        "optNormal": "Normal", "optNightmare": "Cauchemar", "optHell": "Enfer", "optTorment": "Tourment",
        "optAct1": "Acte 1", "optAct2": "Acte 2", "optAct3": "Acte 3",
        "optThStage": "PHASE", "optThLv": "NIVEAU", "optThWaves": "VAGUES", "optThHp": "HP TOTAL",
        "optThExp": "EXP / RUN", "optThGold": "OR / RUN", "optThExpHp": "EXP / HP",
        "optSortStage": "Trier par Phase", "optSortExp": "Trier par EXP", "optSortGold": "Trier par Or", "optSortExpHp": "Trier par EXP/HP",
        "calcTitle": "Calculatrice de Farm par Heure", "calcLevel": "Niveau (Char)", "calcAct": "Acte", "calcDiff": "Difficulté", "calcPhase": "Phase",
        "calcTime": "Temps (sec)", "calcMode": "Mode", "calcOnline": "En ligne", "calcOffline": "Hors ligne",
        "calcOffXp": "XP Hors Ligne (%)", "calcOffGold": "Or Hors Ligne (%)", "calcAddRow": "+ Comparer une Autre Carte",
        "calcBtnAll": "Tout Calculer", "calcOption": "Option", "calcBest": "🏆 Meilleur",
        "calcDisclaimer": "<em>* <strong>Avis :</strong> Les résultats sont des valeurs estimées, car plusieurs facteurs peuvent les modifier. Le calcul en ligne est basé uniquement sur la valeur de base de la carte, la calculatrice devant encore être ajustée à l'avenir pour intégrer toutes les variations de runes du jeu.</em>",
        "optTabBackup": "Sauvegarde / Enregistrer", "backupTitle": "Gestion des Données", "backupDesc": "Exportez vos chronomètres, cartes enregistrées et paramètres vers un fichier JSON et conservez-le en sécurité. Si vous devez changer de navigateur ou d'ordinateur, importez simplement ce fichier.", "backupExport": "Exporter Sauvegarde (.json)", "backupImport": "Importer Sauvegarde (.json)", "backupNoData": "Aucune donnée trouvée à exporter.", "backupSuccessExport": "Sauvegarde exportée avec succès!", "backupSuccessImport": "Sauvegarde importée avec succès! Rechargement...", "backupErrorImport": "Erreur lors de l'importation du fichier. Assurez-vous que le JSON est valide."
    },
    "de": {
        "optTabTimers": "Truhen-Timer", "optTabOptimizer": "Farm-Optimierer",
        "optFilterDiff": "SCHWIERIGKEIT", "optFilterAct": "AKT", "optAll": "Alle",
        "optNormal": "Normal", "optNightmare": "Albtraum", "optHell": "Hölle", "optTorment": "Qual",
        "optAct1": "Akt 1", "optAct2": "Akt 2", "optAct3": "Akt 3",
        "optThStage": "PHASE", "optThLv": "LEVEL", "optThWaves": "WELLEN", "optThHp": "GESAMT-HP",
        "optThExp": "EP / RUN", "optThGold": "GOLD / RUN", "optThExpHp": "EP / HP",
        "optSortStage": "Nach Phase sortieren", "optSortExp": "Nach EP sortieren", "optSortGold": "Nach Gold sortieren", "optSortExpHp": "Nach EP/HP sortieren",
        "calcTitle": "Farm pro Stunde Rechner", "calcLevel": "Level (Char)", "calcAct": "Akt", "calcDiff": "Schwierigkeit", "calcPhase": "Phase",
        "calcTime": "Zeit (Sek)", "calcMode": "Modus", "calcOnline": "Online", "calcOffline": "Offline",
        "calcOffXp": "Offline EP (%)", "calcOffGold": "Offline Gold (%)", "calcAddRow": "+ Andere Karte vergleichen",
        "calcBtnAll": "Alle Berechnen", "calcOption": "Option", "calcBest": "🏆 Bester",
        "calcDisclaimer": "<em>* <strong>Hinweis:</strong> Die Ergebnisse sind Schätzwerte, da mehrere Faktoren diese beeinflussen können. Die Online-Berechnung basiert ausschließlich auf dem Basiswert der Karte, da der Rechner in Zukunft noch angepasst werden muss, um alle Runenvariationen im Spiel zu berücksichtigen.</em>",
        "optTabBackup": "Backup / Speichern", "backupTitle": "Datenverwaltung", "backupDesc": "Exportieren Sie Ihre Timer, gespeicherten Karten und Einstellungen in eine JSON-Datei und behalten Sie sie. Wenn Sie den Browser oder Computer wechseln müssen, importieren Sie einfach diese Datei.", "backupExport": "Backup exportieren (.json)", "backupImport": "Backup importieren (.json)", "backupNoData": "Keine Daten zum Exportieren gefunden.", "backupSuccessExport": "Backup erfolgreich exportiert!", "backupSuccessImport": "Backup erfolgreich importiert! Neuladen...", "backupErrorImport": "Fehler beim Importieren der Datei. Bitte stellen Sie sicher, dass das JSON gültig ist."
    },
    "ru": {
        "optTabTimers": "Таймеры сундуков", "optTabOptimizer": "Оптимизатор фарма",
        "optFilterDiff": "СЛОЖНОСТЬ", "optFilterAct": "АКТ", "optAll": "Все",
        "optNormal": "Обычный", "optNightmare": "Кошмар", "optHell": "Ад", "optTorment": "Истязание",
        "optAct1": "Акт 1", "optAct2": "Акт 2", "optAct3": "Акт 3",
        "optThStage": "ДАННЫЕ ЭТАПА", "optThLv": "УР", "optThWaves": "ВОЛНЫ", "optThHp": "ВСЕГО HP",
        "optThExp": "ОПЫТ / ЗАЧИСТКА", "optThGold": "ЗОЛОТО / ЗАЧИСТКА", "optThExpHp": "ОПЫТ / HP",
        "optSortStage": "Сортировать по этапам", "optSortExp": "Сортировать по опыту", "optSortGold": "Сортировать по золоту", "optSortExpHp": "Сортировать по Опыт/HP",
        "calcTitle": "Калькулятор фарма в час", "calcLevel": "Уровень (Перс)", "calcAct": "Акт", "calcDiff": "Сложность", "calcPhase": "Этап",
        "calcTime": "Время (сек)", "calcMode": "Режим", "calcOnline": "Онлайн", "calcOffline": "Офлайн",
        "calcOffXp": "Офлайн опыт (%)", "calcOffGold": "Офлайн золото (%)", "calcAddRow": "+ Сравнить другую карту",
        "calcBtnAll": "Рассчитать все", "calcOption": "Опция", "calcBest": "🏆 Лучший",
        "calcDisclaimer": "<em>* <strong>Примечание:</strong> Результаты являются приблизительными, так как на них могут влиять несколько факторов. Онлайн-расчет основан исключительно на базовом значении карты, так как в будущем калькулятор потребует доработки для учета всех вариаций рун в игре.</em>",
        "optTabBackup": "Резервная копия / Сохранить", "backupTitle": "Управление данными", "backupDesc": "Экспортируйте ваши таймеры, сохраненные карты и настройки в файл JSON и сохраните его. Если вам нужно сменить браузер или компьютер, просто импортируйте этот файл.", "backupExport": "Экспорт копии (.json)", "backupImport": "Импорт копии (.json)", "backupNoData": "Нет данных для экспорта.", "backupSuccessExport": "Резервная копия успешно экспортирована!", "backupSuccessImport": "Резервная копия успешно импортирована! Перезагрузка...", "backupErrorImport": "Ошибка при импорте файла. Убедитесь, что JSON действителен."
    },
    "ko": {
        "optTabTimers": "상자 타이머", "optTabOptimizer": "파밍 최적화",
        "optFilterDiff": "난이도", "optFilterAct": "막", "optAll": "전체",
        "optNormal": "노멀", "optNightmare": "악몽", "optHell": "지옥", "optTorment": "고행",
        "optAct1": "1막", "optAct2": "2막", "optAct3": "3막",
        "optThStage": "단계 데이터", "optThLv": "레벨", "optThWaves": "웨이브", "optThHp": "총 체력",
        "optThExp": "경험치 / 클리어", "optThGold": "골드 / 클리어", "optThExpHp": "경험치 / 체력",
        "optSortStage": "단계별 정렬", "optSortExp": "경험치별 정렬", "optSortGold": "골드별 정렬", "optSortExpHp": "경험치/체력별 정렬",
        "calcTitle": "시간당 파밍 계산기", "calcLevel": "레벨 (캐릭터)", "calcAct": "막", "calcDiff": "난이도", "calcPhase": "단계",
        "calcTime": "시간 (초)", "calcMode": "모드", "calcOnline": "온라인", "calcOffline": "오프라인",
        "calcOffXp": "오프라인 경험치 (%)", "calcOffGold": "오프라인 골드 (%)", "calcAddRow": "+ 다른 맵 비교",
        "calcBtnAll": "전체 계산", "calcOption": "옵션", "calcBest": "🏆 최고",
        "calcDisclaimer": "<em>* <strong>주의:</strong> 결과는 예상 수치이며 여러 요인에 따라 달라질 수 있습니다. 온라인 계산은 맵의 기본값만을 기준으로 하며, 향후 게임 내 모든 룬의 변동 사항을 반영하기 위해 계산기 수정이 필요합니다.</em>",
        "optTabBackup": "백업 / 저장", "backupTitle": "데이터 관리", "backupDesc": "타이머, 저장된 지도 및 설정을 JSON 파일로 내보내고 보관하십시오. 브라우저나 컴퓨터를 변경해야 할 경우 이 파일을 가져오기만 하면 됩니다.", "backupExport": "백업 내보내기 (.json)", "backupImport": "백업 가져오기 (.json)", "backupNoData": "내보낼 데이터가 없습니다.", "backupSuccessExport": "백업을 성공적으로 내보냈습니다!", "backupSuccessImport": "백업을 성공적으로 가져왔습니다! 새로 고침 중...", "backupErrorImport": "파일 가져오기 오류입니다. 유효한 JSON인지 확인하십시오."
    },
    "zh-CN": {
        "optTabTimers": "宝箱计时器", "optTabOptimizer": "刷图优化器",
        "optFilterDiff": "难度", "optFilterAct": "章节", "optAll": "全部",
        "optNormal": "普通", "optNightmare": "噩梦", "optHell": "地狱", "optTorment": "折磨",
        "optAct1": "第一章", "optAct2": "第二章", "optAct3": "第三章",
        "optThStage": "阶段数据", "optThLv": "等级", "optThWaves": "波数", "optThHp": "总血量",
        "optThExp": "经验 / 通关", "optThGold": "金币 / 通关", "optThExpHp": "经验 / 血量",
        "optSortStage": "按阶段排序", "optSortExp": "按经验排序", "optSortGold": "按金币排序", "optSortExpHp": "按经验/血量排序",
        "calcTitle": "每小时刷图计算器", "calcLevel": "角色等级", "calcAct": "章节", "calcDiff": "难度", "calcPhase": "阶段",
        "calcTime": "时间（秒）", "calcMode": "模式", "calcOnline": "在线", "calcOffline": "离线",
        "calcOffXp": "离线经验值 (%)", "calcOffGold": "离线金币 (%)", "calcAddRow": "+ 比较另一张地图",
        "calcBtnAll": "全部计算", "calcOption": "选项", "calcBest": "🏆 最佳",
        "calcDisclaimer": "<em>* <strong>注意：</strong> 结果为估算值，因为多种因素可能改变这些数值。在线计算仅基于地图基础值，由于将来还需调整计算器以适应游戏中所有符文变量。</em>"
    },
    "zh-TW": {
        "optTabTimers": "寶箱計時器", "optTabOptimizer": "刷圖優化器",
        "optFilterDiff": "難度", "optFilterAct": "章節", "optAll": "全部",
        "optNormal": "普通", "optNightmare": "噩夢", "optHell": "地獄", "optTorment": "折磨",
        "optAct1": "第一章", "optAct2": "第二章", "optAct3": "第三章",
        "optThStage": "階段數據", "optThLv": "等級", "optThWaves": "波數", "optThHp": "總血量",
        "optThExp": "經驗 / 通關", "optThGold": "金幣 / 通關", "optThExpHp": "經驗 / 血量",
        "optSortStage": "按階段排序", "optSortExp": "按經驗排序", "optSortGold": "按金幣排序", "optSortExpHp": "按經驗/血量排序",
        "calcTitle": "每小時刷圖計算器", "calcLevel": "角色等級", "calcAct": "章節", "calcDiff": "難度", "calcPhase": "階段",
        "calcTime": "時間（秒）", "calcMode": "模式", "calcOnline": "在線", "calcOffline": "離線",
        "calcOffXp": "離線經驗值 (%)", "calcOffGold": "離線金幣 (%)", "calcAddRow": "+ 比較另一張地圖",
        "calcBtnAll": "全部計算", "calcOption": "選項", "calcBest": "🏆 最佳",
        "calcDisclaimer": "<em>* <strong>注意：</strong> 結果為估算值，編號多種因素可能改變這些數值。在線計算僅基於地圖基礎值，由於將來還需調整計算器以適應遊戲中所有符文變數。</em>",
        "optTabBackup": "備份 / 保存", "backupTitle": "數據管理", "backupDesc": "將您的計時器、保存的地圖和設置導出到 JSON 文件中並妥善保存。如果您需要更換瀏覽器或計算機，只需導入此文件即可。", "backupExport": "導出備份 (.json)", "backupImport": "導入備份 (.json)", "backupNoData": "未找到要導出的數據。", "backupSuccessExport": "備份成功導出！", "backupSuccessImport": "備份成功導入！正在重新加載...", "backupErrorImport": "導入文件時出錯。請確保 JSON 有效。"
    },
    "pt-PT": {
        "optTabTimers": "Cronómetros de Baús", "optTabOptimizer": "Otimizador de Farm",
        "optFilterDiff": "DIFICULDADE", "optFilterAct": "ATO", "optAll": "Todos",
        "optNormal": "Normal", "optNightmare": "Nightmare", "optHell": "Hell", "optTorment": "Torment",
        "optAct1": "Ato 1", "optAct2": "Ato 2", "optAct3": "Ato 3",
        "optThStage": "Fase", "optThLv": "Nível", "optThWaves": "Ondas", "optThHp": "HP Total",
        "optThExp": "EXP / Run", "optThGold": "Ouro / Run", "optThExpHp": "EXP / HP",
        "optSortStage": "Ordenar por Fase", "optSortExp": "Ordenar por EXP", "optSortGold": "Ordenar por Ouro", "optSortExpHp": "Ordenar por EXP/HP",
        "calcTitle": "Calculadora de Farm por Hora", "calcLevel": "Nível (Char)", "calcAct": "Ato", "calcDiff": "Dificuldade", "calcPhase": "Fase",
        "calcTime": "Tempo (seg)", "calcMode": "Modo", "calcOnline": "Online", "calcOffline": "Offline",
        "calcOffXp": "Offline XP (%)", "calcOffGold": "Offline Ouro (%)", "calcAddRow": "+ Comparar Outro Mapa",
        "calcBtnAll": "Calcular Todos", "calcOption": "Opção", "calcBest": "🏆 Melhor",
        "calcDisclaimer": "<em>* <strong>Aviso:</strong> Os resultados são valores estimados, visto que existem vários fatores que podem alterar esse valor. O cálculo online é baseado apenas no valor base do mapa, pois a calculadora ainda precisa ser ajustada no futuro para comportar todas as variações de runas do jogo.</em>",
        "optTabBackup": "Cópia de Segurança / Guardar", "backupTitle": "Gestão de Dados", "backupDesc": "Exporte os seus cronómetros, mapas guardados e configurações para um ficheiro JSON e guarde num local seguro. Se precisar de mudar de navegador ou computador, basta importar este ficheiro.", "backupExport": "Exportar Cópia (.json)", "backupImport": "Importar Cópia (.json)", "backupNoData": "Nenhuns dados encontrados para exportar.", "backupSuccessExport": "Cópia de segurança exportada com sucesso!", "backupSuccessImport": "Cópia de segurança importada com sucesso! A recarregar...", "backupErrorImport": "Erro ao importar ficheiro. Certifique-se de que o JSON é válido."
    },
    "ja": {
        "optTabTimers": "宝箱タイマー", "optTabOptimizer": "ファーム最適化",
        "optFilterDiff": "難易度", "optFilterAct": "章", "optAll": "すべて",
        "optNormal": "ノーマル", "optNightmare": "ナイトメア", "optHell": "ヘル", "optTorment": "トーメント",
        "optAct1": "第1章", "optAct2": "第2章", "optAct3": "第3章",
        "optThStage": "ステージデータ", "optThLv": "レベル", "optThWaves": "ウェーブ", "optThHp": "合計HP",
        "optThExp": "経験値 / クリア", "optThGold": "ゴールド / クリア", "optThExpHp": "経験値 / HP",
        "optSortStage": "ステージ順", "optSortExp": "経験値順", "optSortGold": "ゴールド順", "optSortExpHp": "経験値/HP順",
        "calcTitle": "1時間あたりのファーム計算機", "calcLevel": "レベル (キャラ)", "calcAct": "章", "calcDiff": "難易度", "calcPhase": "ステージ",
        "calcTime": "時間 (秒)", "calcMode": "モード", "calcOnline": "オンライン", "calcOffline": "オフライン",
        "calcOffXp": "オフライン経験値 (%)", "calcOffGold": "オフラインゴールド (%)", "calcAddRow": "+ 別のマップを比較",
        "calcBtnAll": "すべて計算", "calcOption": "オプション", "calcBest": "🏆 ベスト",
        "calcDisclaimer": "<em>* <strong>注意：</strong> 結果は複数の要因によって変化する可能性があるため、推定値です。オンライン計算はマップの基本値のみに基づいており、将来的にゲーム内のすべてのルーンのバリエーションに対応するため計算機を調整する必要があります。</em>",
        "optTabBackup": "バックアップ/保存", "backupTitle": "データ管理", "backupDesc": "タイマー、保存されたマップ、設定をJSONファイルにエクスポートして保管してください。ブラウザやPCを変更する場合は、このファイルをインポートするだけです。", "backupExport": "バックアップをエクスポート (.json)", "backupImport": "バックアップをインポート (.json)", "backupNoData": "エクスポートするデータが見つかりません。", "backupSuccessExport": "バックアップをエクスポートしました！", "backupSuccessImport": "バックアップをインポートしました！再読み込み中...", "backupErrorImport": "ファイルのインポート中にエラーが発生しました。有効なJSONであることを確認してください。"
    }
};

Object.keys(optTranslations).forEach(lang => {
    Object.assign(translations[lang], optTranslations[lang]);
});

const optAboutTranslations = {
    "pt-BR": { optTabAbout: "Sobre", aboutTitle: "Task Bar Hero Companion", aboutP1: "Este projeto foi criado para ajudar os jogadores de Task Bar Hero a otimizarem seus ganhos, oferecendo ferramentas para cronometrar os baús no jogo de forma eficiente e calcular o melhor mapa para farmar ouro e experiência.", aboutP2: "A ferramenta é totalmente executada no navegador, salvando suas configurações localmente para que você não as perca ao recarregar a página.", aboutDev: "Desenvolvedor" },
    "en": { optTabAbout: "About", aboutTitle: "Task Bar Hero Companion", aboutP1: "This project was created to help Task Bar Hero players optimize their gains, offering tools to efficiently time chests in-game and calculate the best map for farming gold and experience.", aboutP2: "The tool runs completely in your browser, saving your settings locally so you don't lose them when you reload the page.", aboutDev: "Developer" },
    "es": { optTabAbout: "Acerca de", aboutTitle: "Task Bar Hero Companion", aboutP1: "Este proyecto fue creado para ayudar a los jugadores de Task Bar Hero a optimizar sus ganancias, ofreciendo herramientas para cronometrar cofres eficientemente en el juego y calcular el mejor mapa para farmear oro y experiencia.", aboutP2: "La herramienta se ejecuta completamente en tu navegador, guardando tu configuración localmente para que no la pierdas al recargar la página.", aboutDev: "Desarrollador" },
    "fr": { optTabAbout: "À propos", aboutTitle: "Task Bar Hero Companion", aboutP1: "Ce projet a été créé pour aider les joueurs de Task Bar Hero à optimiser leurs gains, en offrant des outils pour chronométrer efficacement les coffres dans le jeu et calculer la meilleure carte pour farmer de l'or et de l'expérience.", aboutP2: "L'outil s'exécute entièrement dans votre navigateur, en sauvegardant vos paramètres localement pour que vous ne les perdiez pas lors du rechargement de la page.", aboutDev: "Développeur" },
    "de": { optTabAbout: "Über uns", aboutTitle: "Task Bar Hero Companion", aboutP1: "Dieses Projekt wurde ins Leben gerufen, um Task Bar Hero-Spielern zu helfen, ihre Gewinne zu optimieren. Es bietet Tools, um Truhen im Spiel effizient zu timen und die beste Karte zum Farmen von Gold und Erfahrung zu berechnen.", aboutP2: "Das Tool läuft vollständig in Ihrem Browser und speichert Ihre Einstellungen lokal, damit sie beim Neuladen der Seite nicht verloren gehen.", aboutDev: "Entwickler" },
    "ru": { optTabAbout: "О нас", aboutTitle: "Task Bar Hero Companion", aboutP1: "Этот проект был создан, чтобы помочь игрокам Task Bar Hero оптимизировать свои доходы, предлагая инструменты для эффективного тайминга сундуков в игре и расчета лучшей карты для фарма золота и опыта.", aboutP2: "Инструмент полностью работает в вашем браузере, сохраняя ваши настройки локально, чтобы вы не потеряли их при перезагрузке страницы.", aboutDev: "Разработчик" },
    "ko": { optTabAbout: "정보", aboutTitle: "Task Bar Hero Companion", aboutP1: "이 프로젝트는 Task Bar Hero 플레이어가 수익을 극대화할 수 있도록 돕기 위해 만들어졌으며, 게임 내 상자 시간을 효율적으로 측정하고 골드와 경험치를 파밍하기 위한 최고의 지도를 계산하는 도구를 제공합니다.", aboutP2: "이 도구는 브라우저에서 완전히 실행되며, 설정을 로컬에 저장하여 페이지를 새로 고칠 때 손실되지 않도록 합니다.", aboutDev: "개발자" },
    "zh-CN": { optTabAbout: "关于", aboutTitle: "Task Bar Hero Companion", aboutP1: "该项目旨在帮助 Task Bar Hero 玩家优化收益，提供工具以高效地计算游戏内宝箱时间，并计算最佳的刷金币和经验地图。", aboutP2: "该工具完全在您的浏览器中运行，并在本地保存您的设置，因此在重新加载页面时不会丢失它们。", aboutDev: "开发者" },
    "zh-TW": { optTabAbout: "關於", aboutTitle: "Task Bar Hero Companion", aboutP1: "該項目旨在幫助 Task Bar Hero 玩家優化收益，提供工具以高效地計算遊戲內寶箱時間，並計算最佳的刷金幣和經驗地圖。", aboutP2: "該工具完全在您的瀏覽器中運行，並在本地保存您的設置，因此在重新加載頁面時不會丟失它們。", aboutDev: "開發者" },
    "pt-PT": { optTabAbout: "Sobre", aboutTitle: "Task Bar Hero Companion", aboutP1: "Este projeto foi criado para ajudar os jogadores de Task Bar Hero a otimizar os seus ganhos, oferecendo ferramentas para cronometrar os baús no jogo de forma eficiente e calcular o melhor mapa para farmar ouro e experiência.", aboutP2: "A ferramenta é executada inteiramente no seu navegador, guardando as suas configurações localmente para que não as perca ao recarregar a página.", aboutDev: "Desenvolvedor" },
    "ja": { optTabAbout: "情報", aboutTitle: "Task Bar Hero Companion", aboutP1: "このプロジェクトは、Task Bar Hero のプレイヤーが収益を最適化できるように作成されており、ゲーム内の宝箱の時間を効率的に測定し、ゴールドと経験値をファームするための最適なマップを計算するツールを提供します。", aboutP2: "このツールはブラウザ上で完全に実行され、設定をローカルに保存するため、ページをリロードしても設定が失われることはありません。", aboutDev: "開発者" }
};

Object.keys(optAboutTranslations).forEach(lang => {
    Object.assign(translations[lang], optAboutTranslations[lang]);
});

const optSuggestTranslations = {
    "pt-BR": { optSuggest: "Enviar Sugestão", suggestTitle: "Enviar Sugestão", suggestDesc: "Encontrou um bug ou tem uma ideia? Mande pra gente!", suggestEmailLabel: "Seu E-mail (Opcional)", suggestMsgLabel: "Mensagem", suggestCancel: "Cancelar", suggestSend: "Enviar", suggestEmailPlaceholder: "Para receber resposta...", suggestMsgPlaceholder: "Escreva sua sugestão aqui..." },
    "en": { optSuggest: "Send Suggestion", suggestTitle: "Send Suggestion", suggestDesc: "Found a bug or have an idea? Send it to us!", suggestEmailLabel: "Your Email (Optional)", suggestMsgLabel: "Message", suggestCancel: "Cancel", suggestSend: "Send", suggestEmailPlaceholder: "To receive a reply...", suggestMsgPlaceholder: "Write your suggestion here..." },
    "es": { optSuggest: "Enviar Sugerencia", suggestTitle: "Enviar Sugerencia", suggestDesc: "¿Encontraste un error o tienes una idea? ¡Envíanosla!", suggestEmailLabel: "Tu Correo (Opcional)", suggestMsgLabel: "Mensaje", suggestCancel: "Cancelar", suggestSend: "Enviar", suggestEmailPlaceholder: "Para recibir respuesta...", suggestMsgPlaceholder: "Escribe tu sugerencia aquí..." },
    "fr": { optSuggest: "Envoyer une Suggestion", suggestTitle: "Envoyer une Suggestion", suggestDesc: "Vous avez trouvé un bug ou avez une idée ? Envoyez-la nous !", suggestEmailLabel: "Votre E-mail (Optionnel)", suggestMsgLabel: "Message", suggestCancel: "Annuler", suggestSend: "Envoyer", suggestEmailPlaceholder: "Pour recevoir une réponse...", suggestMsgPlaceholder: "Écrivez votre suggestion ici..." },
    "de": { optSuggest: "Vorschlag Senden", suggestTitle: "Vorschlag Senden", suggestDesc: "Fehler gefunden oder eine Idee? Schick sie uns!", suggestEmailLabel: "Deine E-Mail (Optional)", suggestMsgLabel: "Nachricht", suggestCancel: "Abbrechen", suggestSend: "Senden", suggestEmailPlaceholder: "Um eine Antwort zu erhalten...", suggestMsgPlaceholder: "Schreibe hier deinen Vorschlag..." },
    "ru": { optSuggest: "Отправить Предложение", suggestTitle: "Отправить Предложение", suggestDesc: "Нашли ошибку или есть идея? Отправьте нам!", suggestEmailLabel: "Ваш E-mail (Необязательно)", suggestMsgLabel: "Сообщение", suggestCancel: "Отмена", suggestSend: "Отправить", suggestEmailPlaceholder: "Чтобы получить ответ...", suggestMsgPlaceholder: "Напишите свое предложение здесь..." },
    "ko": { optSuggest: "제안 보내기", suggestTitle: "제안 보내기", suggestDesc: "버그를 발견했거나 아이디어가 있나요? 저희에게 보내주세요!", suggestEmailLabel: "이메일 (선택 사항)", suggestMsgLabel: "메시지", suggestCancel: "취소", suggestSend: "보내기", suggestEmailPlaceholder: "답장을 받으려면...", suggestMsgPlaceholder: "여기에 제안을 작성하세요..." },
    "zh-CN": { optSuggest: "发送建议", suggestTitle: "发送建议", suggestDesc: "发现错误或有想法？发送给我们！", suggestEmailLabel: "您的电子邮件（可选）", suggestMsgLabel: "消息", suggestCancel: "取消", suggestSend: "发送", suggestEmailPlaceholder: "为了接收回复...", suggestMsgPlaceholder: "在这里写下您的建议..." },
    "zh-TW": { optSuggest: "發送建議", suggestTitle: "發送建議", suggestDesc: "發現錯誤或有想法？發送給我們！", suggestEmailLabel: "您的電子郵件（可選）", suggestMsgLabel: "消息", suggestCancel: "取消", suggestSend: "發送", suggestEmailPlaceholder: "為了接收回覆...", suggestMsgPlaceholder: "在這裡寫下您的建議..." },
    "pt-PT": { optSuggest: "Enviar Sugestão", suggestTitle: "Enviar Sugestão", suggestDesc: "Encontrou um erro ou tem uma ideia? Envie para nós!", suggestEmailLabel: "O seu E-mail (Opcional)", suggestMsgLabel: "Mensagem", suggestCancel: "Cancelar", suggestSend: "Enviar", suggestEmailPlaceholder: "Para receber resposta...", suggestMsgPlaceholder: "Escreva aqui a sua sugestão..." },
    "ja": { optSuggest: "提案を送信", suggestTitle: "提案を送信", suggestDesc: "バグを見つけたか、アイデアがありますか？私たちに送ってください！", suggestEmailLabel: "あなたのメール (任意)", suggestMsgLabel: "メッセージ", suggestCancel: "キャンセル", suggestSend: "送信", suggestEmailPlaceholder: "返信を受け取るには...", suggestMsgPlaceholder: "ここに提案を書いてください..." }
};

Object.keys(optSuggestTranslations).forEach(lang => {
    Object.assign(translations[lang], optSuggestTranslations[lang]);
});

/* ==========================================================
   Local Storage Logic
   ========================================================== */

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

let isLoadingData = false;

function saveData() {
    if (isLoadingData) return;
    try {
        const timers = [];
        document.querySelectorAll('#timers-container .timer-row').forEach(row => {
            const selects = row.querySelectorAll('select');
            if (selects.length >= 3) {
                timers.push({
                    act: selects[0].value,
                    diff: selects[1].value,
                    phase: selects[2].value
                });
            }
        });

        const calcs = [];
        document.querySelectorAll('#calc-rows-container .calc-row').forEach(row => {
            const id = row.id.replace('calc-row-', '');
            calcs.push({
                level: document.getElementById('calc-level-' + id)?.value || '1',
                act: document.getElementById('calc-act-' + id)?.value || 'Ato 1',
                diff: document.getElementById('calc-diff-' + id)?.value || 'Normal',
                phase: document.getElementById('calc-phase-' + id)?.value || '',
                time: document.getElementById('calc-time-' + id)?.value || '300',
                mode: document.getElementById('calc-mode-' + id)?.value || 'online',
                offXp: document.getElementById('calc-offline-xp-' + id)?.value || '0',
                offGold: document.getElementById('calc-offline-gold-' + id)?.value || '0'
            });
        });

        const defaultDuration = document.getElementById('default-duration') ? document.getElementById('default-duration').value : 14;
        const globalExp = document.getElementById('global-exp-bonus') ? document.getElementById('global-exp-bonus').value : '0';
        const globalGold = document.getElementById('global-gold-bonus') ? document.getElementById('global-gold-bonus').value : '0';

        const data = { timers, calcs, defaultDuration, globalExp, globalGold };
        localStorage.setItem('tbh_data', JSON.stringify(data));
        console.log("Dados salvos com sucesso", data);
    } catch (e) {
        console.error("Erro crítico ao salvar dados:", e);
    }
}

function loadData() {
    isLoadingData = true;
    try {
        const dataStr = localStorage.getItem('tbh_data');
        if (dataStr) {
            const data = JSON.parse(dataStr);
            if (data.defaultDuration && document.getElementById('default-duration')) {
                document.getElementById('default-duration').value = data.defaultDuration;
            }
            if (data.globalExp && document.getElementById('global-exp-bonus')) {
                document.getElementById('global-exp-bonus').value = data.globalExp;
            }
            if (data.globalGold && document.getElementById('global-gold-bonus')) {
                document.getElementById('global-gold-bonus').value = data.globalGold;
            }
            
            if (data.timers && data.timers.length > 0) {
                const container = document.getElementById('timers-container');
                if (container) {
                    container.innerHTML = '';
                    data.timers.forEach(t => addTimer(t.act, t.diff, t.phase));
                }
            }
            if (data.calcs && data.calcs.length > 0) {
                const calcContainer = document.getElementById('calc-rows-container');
                if (calcContainer) {
                    calcContainer.innerHTML = '';
                    calcRowCount = 0;
                    data.calcs.forEach(c => {
                        addCalcRow();
                        const id = calcRowCount;
                        
                        const elLevel = document.getElementById('calc-level-' + id);
                        if(elLevel) elLevel.value = c.level;
                        
                        const elAct = document.getElementById('calc-act-' + id);
                        if(elAct) elAct.value = c.act;
                        
                        const elDiff = document.getElementById('calc-diff-' + id);
                        if(elDiff) elDiff.value = c.diff;
                        
                        updateCalcPhases(id);
                        setTimeout(() => {
                            const phaseSelect = document.getElementById('calc-phase-' + id);
                            if (phaseSelect && c.phase) phaseSelect.value = c.phase;
                        }, 10);
                        
                        const elTime = document.getElementById('calc-time-' + id);
                        if(elTime) elTime.value = c.time;
                        
                        const elMode = document.getElementById('calc-mode-' + id);
                        if(elMode) elMode.value = c.mode;
                        
                        toggleOfflineFields(id);
                        
                        const elXp = document.getElementById('calc-offline-xp-' + id);
                        if(elXp) elXp.value = c.offXp || '0';
                        
                        const elGold = document.getElementById('calc-offline-gold-' + id);
                        if(elGold) elGold.value = c.offGold || '0';
                    });
                }
            } else if (document.getElementById('calc-rows-container')) {
                addCalcRow();
            }
        } else if (document.getElementById('calc-rows-container')) {
            addCalcRow();
        }
    } catch (e) {
        console.error('Failed to load data', e);
        if (document.getElementById('calc-rows-container')) addCalcRow();
    } finally {
        isLoadingData = false;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const btnAudio = document.getElementById('btn-toggle-audio');
    if (btnAudio) btnAudio.innerHTML = isAudioEnabled ? '🔊 Som: ON' : '🔇 Som: OFF';
    
    const langSelect = document.getElementById('language-selector');
    if (langSelect) langSelect.value = currentLang;
    changeLanguage(currentLang);
    
    loadData();

    const savedVol = localStorage.getItem('tbh_audio_volume');
    const volumeSlider = document.getElementById('volume-slider');
    if (volumeSlider && savedVol !== null) {
        volumeSlider.value = savedVol;
    }
    if (volumeSlider) {
        volumeSlider.addEventListener('change', () => {
            localStorage.setItem('tbh_audio_volume', volumeSlider.value);
            playAlertSound(true);
        });
    }

    const debouncedSaveData = debounce(saveData, 500);

    document.addEventListener('change', (e) => {
        if (e.target.matches('input') || e.target.matches('select')) {
            debouncedSaveData();
        }
    });
    document.addEventListener('input', (e) => {
        if (e.target.matches('input') || e.target.matches('textarea')) {
            debouncedSaveData();
        }
    });

    // PWA Install Logic
    let deferredPrompt;
    const btnInstall = document.getElementById('btn-install-pwa');

    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent the mini-infobar from appearing on mobile
        e.preventDefault();
        // Stash the event so it can be triggered later.
        deferredPrompt = e;
        // Update UI notify the user they can install the PWA
        if (btnInstall) {
            btnInstall.style.display = 'block';
        }
    });

    if (btnInstall) {
        btnInstall.addEventListener('click', async (e) => {
            e.preventDefault();
            if (deferredPrompt) {
                // Show the install prompt
                deferredPrompt.prompt();
                // Wait for the user to respond to the prompt
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                }
                // We've used the prompt, and can't use it again, throw it away
                deferredPrompt = null;
            } else {
                alert(translations[currentLang]?.pwaManualInstall || "Para instalar o aplicativo, acesse o menu do seu navegador (três pontinhos) e clique em 'Instalar Aplicativo' ou 'Adicionar à Tela Inicial'.");
            }
        });
    }
});

/* ==========================================================
   Backup Logic
   ========================================================== */

function exportData() {
    // Gather all local storage data
    const backup = {
        version: 2,
        tbh_data: JSON.parse(localStorage.getItem('tbh_data')) || {},
        tbh_analytics: JSON.parse(localStorage.getItem('tbh_analytics')) || {},
        tbh_detailed_analytics: JSON.parse(localStorage.getItem('tbh_detailed_analytics')) || [],
        tbh_audio: localStorage.getItem('tbh_audio'),
        tbh_audio_volume: localStorage.getItem('tbh_audio_volume')
    };

    const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tbh_backup_data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert(translations[currentLang]?.backupSuccessExport || 'Backup exportado com sucesso!');
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data && typeof data === 'object') {
                if (data.version === 2) {
                    // New Backup Format
                    if (data.tbh_data) localStorage.setItem('tbh_data', JSON.stringify(data.tbh_data));
                    if (data.tbh_analytics) localStorage.setItem('tbh_analytics', JSON.stringify(data.tbh_analytics));
                    if (data.tbh_detailed_analytics) localStorage.setItem('tbh_detailed_analytics', JSON.stringify(data.tbh_detailed_analytics));
                    if (data.tbh_audio !== undefined) localStorage.setItem('tbh_audio', data.tbh_audio);
                    if (data.tbh_audio_volume !== undefined) localStorage.setItem('tbh_audio_volume', data.tbh_audio_volume);
                } else {
                    // Legacy Format (just the tbh_data object directly)
                    localStorage.setItem('tbh_data', JSON.stringify(data));
                }
                alert(translations[currentLang]?.backupSuccessImport || 'Backup importado com sucesso! Recarregando...');
                location.reload();
            } else {
                throw new Error("Invalid data format");
            }
        } catch (err) {
            console.error(err);
            alert(translations[currentLang]?.backupErrorImport || 'Erro ao importar arquivo. Verifique se o JSON é válido.');
        }
        event.target.value = '';
    };
    reader.readAsText(file);
}

// --- SISTEMA DE SUGESTÕES (FormSubmit AJAX) ---

function openSuggestionModal() {
    document.getElementById('suggestionModal').style.display = 'flex';
}

function closeSuggestionModal() {
    document.getElementById('suggestionModal').style.display = 'none';
    document.getElementById('suggestionForm').reset();
}

function handleSuggestionSubmit(e) {
    e.preventDefault(); 
    
    const btn = document.getElementById('btnSendSuggestion');
    const originalText = btn.innerHTML;
    const form = e.target;
    
    // Feedback visual (carregando)
    btn.innerHTML = 'Enviando...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Chamada para o Webhook de Teste do n8n
    fetch('https://n8n.srv1106088.hstgr.cloud/webhook-test/bcfc36ab-7387-4dfd-9485-37114548ccce', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(async response => {
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        closeSuggestionModal();
        alert("Sugestão enviada com sucesso!");
        if (typeof playSuccessSound === 'function') playSuccessSound(); 
    })
    .catch(error => {
        console.error('Erro:', error);
        alert("Erro ao enviar. Verifique se o n8n está escutando o evento de teste.");
    })
    .finally(() => {
        // Restaura o botão ao estado normal
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
    });
}

/* ==========================================================
   Analytics & Heatmap Logic
   ========================================================== */
function renderAnalytics() {
    const chartContainer = document.getElementById('consistency-chart');
    
    let analytics = {};
    try {
        analytics = JSON.parse(localStorage.getItem('tbh_analytics')) || {};
    } catch (e) {}

    // Analytics Calculation (Lifetime / 6 months) for stats
    const totalDays = 182; 
    const today = new Date();
    
    let totalChests = 0;
    let maxChests = 0;
    let daysWithActivity = 0;
    let maxStreak = 0;
    let currentStreakTemp = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        
        const count = analytics[dateStr] || 0;
        totalChests += count;
        if (count > maxChests) maxChests = count;
        if (count > 0) {
            daysWithActivity++;
            currentStreakTemp++;
            if (currentStreakTemp > maxStreak) maxStreak = currentStreakTemp;
        } else {
            currentStreakTemp = 0;
        }
    }

    // Update Text Stats
    const statTotal = document.getElementById('stat-total-chests');
    if(statTotal) statTotal.textContent = totalChests;
    
    const avg = daysWithActivity > 0 ? (totalChests / daysWithActivity).toFixed(1) : 0;
    const statAvg = document.getElementById('stat-avg-chests');
    if(statAvg) statAvg.textContent = avg;
    
    const statBest = document.getElementById('stat-best-day');
    if(statBest) statBest.textContent = maxChests;
    
    const statEstTime = document.getElementById('stat-est-time');
    if(statEstTime) statEstTime.textContent = Math.floor((totalChests * 13) / 60);
    
    const statMaxStreak = document.getElementById('stat-max-streak');
    if(statMaxStreak) statMaxStreak.textContent = maxStreak;
    
    const statActiveDays = document.getElementById('stat-active-days');
    if(statActiveDays) statActiveDays.textContent = daysWithActivity;

    // Render Bar Chart (Last 14 days)
    if (chartContainer) {
        chartContainer.innerHTML = '';
        const chartDays = 14;
        let chartMaxCount = 1; // Prevent division by zero
        const last14Days = [];
        
        for (let i = chartDays - 1; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const count = analytics[dateStr] || 0;
            if (count > chartMaxCount) chartMaxCount = count;
            last14Days.push({ date: dateStr, count: count, displayDate: d.toLocaleDateString() });
        }
        
        last14Days.forEach(day => {
            const heightPercent = Math.max((day.count / chartMaxCount) * 100, day.count > 0 ? 5 : 0); // min 5% if > 0
            
            const col = document.createElement('div');
            col.className = 'bar-col';
            
            const fill = document.createElement('div');
            fill.className = 'bar-fill';
            fill.style.height = `${heightPercent}%`;
            fill.setAttribute('data-tooltip', `${day.displayDate}: ${day.count} baús`);
            
            const label = document.createElement('div');
            label.className = 'bar-label';
            label.textContent = day.displayDate.substring(0, 5); // Ex: "15/10"
            
            col.appendChild(fill);
            col.appendChild(label);
            chartContainer.appendChild(col);
        });
    }

    renderDetailedLog();
}

function renderDetailedLog() {
    const container = document.getElementById('activity-log-container');
    if (!container) return;
    
    let detailedLog = [];
    try {
        detailedLog = JSON.parse(localStorage.getItem('tbh_detailed_analytics')) || [];
    } catch (e) {}

    container.innerHTML = '';
    
    if (detailedLog.length === 0) {
        container.innerHTML = `<div style="padding: 1rem; color: var(--text-secondary); text-align: center;" data-i18n="statNoLogs">Nenhum registro ainda. Comece a farmar!</div>`;
        if (typeof changeLanguage === 'function') changeLanguage(currentLang);
        return;
    }
    
    // Sort descending (newest first) and take last 50
    const sortedLog = detailedLog.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 50);
    
    sortedLog.forEach(log => {
        const d = new Date(log.date);
        const timeStr = d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const dateStr = d.toLocaleDateString();
        
        const actLabel = log.act || '';
        const diffLabel = log.diff ? ` (${log.diff})` : '';
        const phaseLabel = log.phase || '';
        
        const item = document.createElement('div');
        item.className = 'log-item';
        item.innerHTML = `
            <div class="log-date">${dateStr} ${timeStr}</div>
            <div class="log-details">${actLabel}${diffLabel} - ${phaseLabel}</div>
        `;
        container.appendChild(item);
    });
}

function clearDetailedLog() {
    if (confirm("Tem certeza que deseja limpar o histórico de atividades?")) {
        localStorage.removeItem('tbh_detailed_analytics');
        renderDetailedLog();
    }
}
