// SPDX-License-Identifier: Apache-2.0
import type { Messages, MessageValue } from './i18n.js';
import { WEB_SHELL_LANGUAGES } from './i18n-language.js';
import { MAX_COMPRESS_INSTRUCTIONS_CHARS } from './components/composer/context-compression-modes-messages.js';
type Vars = Record<string, string | number> | undefined;
function num(v: Vars, key: string) {
  return Number(v?.[key] ?? 0);
}
function str(v: Vars, key: string) {
  return String(v?.[key] ?? '');
}
function pluralPt(
  count: string | number | undefined,
  one: string,
  many: string,
) {
  const n = Number(count ?? 0);
  const safe = Number.isFinite(n) ? n : 0;
  return `${safe} ${safe === 1 ? one : many}`;
}
function recordNounPt(count: string | number | undefined) {
  return Number(count ?? 0) === 1 ? 'registro' : 'registros';
}
function actionCountPt(
  one: string,
  many: string,
  verb: string,
  unit: string,
  units: string,
) {
  return (v: Vars) => {
    const count = v?.count ?? 0;
    const label = v?.compact
      ? count === 1
        ? one
        : many
      : count === 1
        ? unit
        : units;
    return `${v?.compact ? '' : verb}${count} ${label}`;
  };
}
export const PT_BR: Messages = {
  "You've used up your weekly credits.{{reset}} You can wait or run /upgrade to get more credits.":
    (v) =>
      `Você usou todos os seus créditos semanais.${v?.['reset'] ?? ''} Você pode esperar ou executar /upgrade para obter mais créditos.`,
  "You've used up your weekly credits.{{reset}} Please try again after the reset.":
    (v) =>
      `Você usou todos os seus créditos semanais.${v?.['reset'] ?? ''} Tente novamente após o reinício.`,
  "You've used up your credits.{{reset}} Please try again after the reset.": (
    v,
  ) =>
    `Você usou todos os seus créditos.${v?.['reset'] ?? ''} Tente novamente após o reinício.`,
  ' Your credits are expected to reset in {{time}}.': (v) =>
    `Seus créditos devem ser reiniciados em ${v?.['time'] ?? ''}.`,
  '{{days}} and {{hours}}': (v) =>
    `${v?.['days'] ?? ''} e ${v?.['hours'] ?? ''}`,
  '1 day': '1 dia',
  '{{count}} days': (v) => `${v?.['count'] ?? ''} dias`,
  '1 hour': '1 hora',
  '{{count}} hours': (v) => `${v?.['count'] ?? ''} horas`,
  'subscription.entryTitle': 'Conta Qwen com Assinatura',
  'subscription.entryDescription':
    'Desbloqueie Qwen Code + Agent com o plano Plus/Pro em chat.qwen.ai',
  'subscription.new': 'Novo',
  'subscription.openPlansDescription':
    'Abre a página de planos do Qwen Code no seu navegador',
  'subscription.switchProviderDescription': 'Escolha outro provedor de modelo',
  'subscription.upgradeDescription': 'Abra os planos de assinatura do Qwen',
  'subscription.commandUnavailable':
    'Faça login na Qwen e selecione um modelo de assinatura da Qwen para usar este comando.',
  'subscription.upgradeFailed':
    'Não foi possível abrir os planos de assinatura do Qwen. Tente novamente.',
  'subscription.signOutDescription':
    'Desconecte este dispositivo da sua conta Qwen',
  'subscription.title': 'Assinatura Qwen',
  'subscription.waiting':
    'Abrindo chat.qwen.ai no seu navegador… Faça login lá para conectar o Qwen Code.',
  'subscription.browserFallback': 'Se o navegador não abriu, acesse:',
  'subscription.pending': 'Aguardando o login…',
  'subscription.checking': 'Verificando sua assinatura…',
  'subscription.waitingForPurchase': 'Aguardando sua assinatura ser ativada…',
  'subscription.included': 'O Qwen Code está incluído no Qwen Plus e Pro',
  'subscription.openAuthorization': 'Abrir página de autorização',
  'subscription.openPlans': 'Ver planos',
  'subscription.checkAgain': 'Tentar conexão novamente',
  'subscription.switchProvider': 'Trocar provedor',
  'subscription.useAnotherAccount': 'Usar outra conta',
  'subscription.successTitle': 'Entrada bem-sucedida',
  'subscription.successDescription': 'Agora você pode usar o Qwen Code.',
  'subscription.accountLabel': 'Conta',
  'subscription.planLabel': 'Plano',
  'subscription.modelLabel': 'Modelo',
  'subscription.startUsing': 'Começar a usar',
  'subscription.signOut': 'Sair',
  'subscription.signedOut':
    'Você saiu da Qwen. Use /auth para entrar novamente.',
  'subscription.signedOutLocally':
    'Você está fora da sessão local, mas a sessão remota não pôde ser cancelada.',
  'subscription.signOutFailed':
    'Não foi possível sair da Qwen. Tente novamente.',
  'subscription.logoutNotRequired':
    'Esta conexão não exige /logout. Use /auth para alternar entre provedores de modelo.',
  'subscription.unavailable':
    'A assinatura do Qwen não está disponível nesta versão.',
  'subscription.cancel': 'Cancelar',
  'subscription.connecting': 'Carregando modelos do provedor…',
  'subscription.refreshFailed':
    'Não foi possível atualizar sua sessão do Qwen. Tente novamente.',
  'subscription.credentialsFailed':
    'Não foi possível ler ou salvar as credenciais do Qwen. Verifique as permissões do arquivo local e o espaço em disco.',
  'subscription.rateLimited':
    'Muitas solicitações. Tente novamente mais tarde.',
  'subscription.networkFailed':
    'A solicitação à rede falhou ou expirou o prazo.',
  'subscription.modelsUnavailable':
    'Não foi possível carregar os modelos. Sua conta ainda está conectada. Tente novamente.',
  'subscription.connected': (v) =>
    `✓ Conectado com sucesso · ${v?.email ?? ''}\u0020\u0020
✓ Plano atual: Qwen ${v?.plan ?? ''}. O Qwen Code está pronto.${
      v?.model
        ? `\u0020\u0020
Modelo: ${v.model}. Execute /upgrade para atualizar seu plano, /usage para ver o uso, ou /model para alternar entre modelos.`
        : ''
    }${
      v?.url
        ? `\u0020\u0020
Se o navegador não abriu, acesse:\u0020\u0020
${v.url}`
        : ''
    }\u0020\u0020
Comandos comuns: /usage   /upgrade   /model   /status   /logout`,
  'subscription.signedIn': (v) => `Conectado com sucesso · ${v?.email ?? ''}`,
  'subscription.modelSummary': (v) =>
    `Modelo: ${v?.model ?? ''}. Execute /upgrade para atualizar seu plano, /usage para ver o uso, ou /model para alternar entre modelos.`,
  'subscription.commonCommands':
    'Comandos comuns: /usage   /upgrade   /model   /status   /logout',
  'subscription.loginRequired':
    'Suas credenciais de login não são mais válidas. Execute /auth para fazer login novamente.',
  'subscription.signedInWithPlan': (v) =>
    `Conectado como ${v?.email ?? ''} (Qwen ${v?.plan ?? ''})`,
  'subscription.ready': (v) =>
    `Plano atual: Qwen ${v?.plan ?? ''}. O Qwen Code está pronto.`,
  'subscription.purchase-required': (v) =>
    `Você está conectado com uma conta ${v?.plan ?? ''}, que não inclui o Qwen Code. Escolha Plus ou Pro no seu navegador; o Qwen Code continua automaticamente após a assinatura.`,
  'remoteAccess.title': 'Permitir conexões remotas',
  'remoteAccess.description':
    'Habilite o acesso a este servidor sem reiniciá-lo. Sessões locais e tarefas continuam em execução.',
  'remoteAccess.server': 'Servidor atual',
  'remoteAccess.loading': 'Verificando o status do acesso remoto…',
  'remoteAccess.on': 'O acesso remoto está ativado.',
  'remoteAccess.off':
    'O acesso remoto está desativado. Ative-o aqui quando necessário; ele é desativado por padrão após uma reinicialização do servidor.',
  'remoteAccess.external':
    'O ouvinte principal está configurado externamente. Este interruptor não pode fechar o acesso aberto pela inicialização ou pela configuração do proxy.',
  'remoteAccess.localOnly':
    'Abra as configurações deste servidor por meio de sua conexão local autorizada para gerenciar o acesso remoto.',
  'remoteAccess.unavailable':
    'Este daemon não suporta configurações de acesso remoto.',
  'remoteAccess.network': 'Interface de rede',
  'remoteAccess.noNetwork':
    'Nenhuma interface IPv4 externa está disponível neste servidor.',
  'remoteAccess.address': 'Endereço de conexão',
  'remoteAccess.reveal': 'Exibir token',
  'remoteAccess.hide': 'Esconder token',
  'remoteAccess.copyToken': 'Copiar token',
  'remoteAccess.reset': 'Redefinir token',
  'remoteAccess.resetHint':
    'Desativar o acesso ou redefinir o token desconecta os clientes remotos. As tarefas do servidor em execução continuam.',
  'remoteAccess.http':
    'HTTP não é criptografado. Use este endereço em uma rede confiável; páginas HTTPS exigem um endpoint HTTPS.',
  'remoteAccess.encrypted':
    'Este endpoint usa HTTPS. O cliente deve confiar no certificado.',
  'remoteAccess.certificateSubject': 'Emissor',
  'remoteAccess.certificateIssuer': 'Emissor',
  'remoteAccess.certificateFingerprint': 'Impressão digital SHA-256',
  'remoteAccess.certificateValidTo': 'Válido até',
  'remoteAccess.certificateTrust':
    'Para um certificado de CA privada, confie na CA raiz emissora na máquina do navegador (por exemplo, rootCA.pem do mkcert), aceite o certificado uma vez ao abrir este endereço, ou encaminhe o daemon por um proxy HTTPS confiável.',
  'remoteAccess.advanced': 'Configurações avançadas de conexão',
  'remoteAccess.port':
    'Porta (deixe em branco para usar a porta atual do servidor)',
  'remoteAccess.origins': 'Origens de página adicionais (uma por linha)',
  'remoteAccess.originsHint':
    'Páginas HTTP em localhost e 127.0.0.1 em qualquer porta já são permitidas. Aplicar origens reconecta clientes remotos.',
  'remoteAccess.apply': 'Aplicar origens',
  'remoteAccess.copied': 'Copiado.',
  'remoteAccess.copyFailed':
    'Não foi possível copiar. Revele e selecione o valor para copiá-lo manualmente.',
  'remoteAccess.rejectedOrigins': 'Origens bloqueadas',
  'remoteAccess.rejectedOriginsHint':
    'Permitir uma origem aplica a nova lista de origens permitidas e desconecta as conexões remotas existentes.',
  'remoteAccess.rejectedOriginCount': (v) =>
    `Tentativas bloqueadas: ${v?.count ?? 0}`,
  'remoteAccess.allowOrigin': 'Permitir',
  'capacityChoice.persistenceUnconfirmed':
    'Não foi possível confirmar a salvaguarda da última rodada interrompida.',
  'capacityChoice.title': 'Escolha um espaço de trabalho para parar',
  'capacityChoice.description':
    'Não há capacidade de ACP disponível. Escolha um espaço de trabalho cujas sessões você deseja parar, ou cancelar e continuar trabalhando.',
  'capacityChoice.warning':
    'Parar interrompe todas as sessões listadas e suas ferramentas. Arquivos, registro do espaço de trabalho e histórico salvo permanecem. Trabalho não salvo pode ser perdido. Fechar este diálogo após a confirmação não desfaz a parada.',
  'capacityChoice.outdated':
    'O rascunho, a sessão ou o daemon mudou. Cancelar e tentar a operação original novamente.',
  'capacityChoice.inProgress':
    'A parada selecionada ainda está sendo resolvida. Atualize o status antes de continuar.',
  'capacityChoice.failedUnreleased':
    'A parada falhou. Este espaço de trabalho permanece indisponível até que os processos antigos sejam confirmados como parados. A capacidade continua reservada. Atualize para verificar a limpeza.',
  'capacityChoice.failedUnknownCleanup':
    'A parada falhou. A limpeza não pôde ser confirmada. Atualize o status antes de continuar.',
  'capacityChoice.workspaces': 'Espaço de trabalho a parar',
  'capacityChoice.requester':
    'Este espaço de trabalho é o responsável pela operação que você está tentando continuar.',
  'capacityChoice.running': 'Em execução',
  'capacityChoice.waiting': 'Aguardando sua resposta',
  'capacityChoice.background': 'Trabalho de segundo plano em execução',
  'capacityChoice.backgroundUnknown':
    'Status do trabalho de segundo plano desconhecido',
  'capacityChoice.none':
    'Nenhum espaço de trabalho pode ser parado aqui no momento. Veja os motivos acima, pare o trabalho independente ou cancele.',
  'capacityChoice.refresh': 'Atualizar status',
  'capacityChoice.continue': 'Continuar a operação original',
  'capacityChoice.confirm': 'Parar estas sessões e continuar',
  'capacityChoice.stopped':
    'Este espaço de trabalho foi parado para liberar capacidade ACP. Retome esta conversa quando necessário.',
  'capacityChoice.resume': 'Retomar conversa',
  'capacityChoice.blocked.stopping': 'Parando',
  'capacityChoice.blocked.not_live': 'Sem ACP ao vivo',
  'capacityChoice.blocked.release_unavailable':
    'A liberação do processo proprietário não pode ser observada',
  'capacityChoice.blocked.session_start_pending':
    'Início ou restauração da sessão em andamento',
  'capacityChoice.blocked.workspace_control_pending':
    'Gerenciamento do espaço de trabalho ou trabalho MCP em andamento',
  'capacityChoice.blocked.session_closing':
    'Fechamento ou reinicialização da sessão em andamento',
  'capacityChoice.blocked.runtime_unavailable':
    'Espaço de trabalho indisponível ou não confiável',
  'capacityChoice.blocked.special_runtime': 'Espaço de trabalho especializado',
  'capacityChoice.blocked.unsupported': 'A parada do runtime não é suportada',
  'capacityChoice.blocked.activity_unknown':
    'Não foi possível observar a atividade',
  'capacityChoice.blocked.pendingSessionStarts': 'Início da sessão pendente',
  'capacityChoice.blocked.acpConnections': 'Um cliente ACP está conectado',
  'capacityChoice.blocked.memoryTasks': 'Tarefa de memória em execução',
  'capacityChoice.blocked.channelWorkers': 'Trabalhador de canal em execução',
  'capacityChoice.blocked.voiceSessions': 'Sessão de voz ativa',
  'capacityChoice.blocked.management_pending':
    'Gerenciamento do espaço de trabalho pendente',
  'capacityChoice.blocked.scheduler_pending':
    'Restauração de sessão agendada em andamento',
  'capacityChoice.blocked.enabled_scheduled_tasks':
    'Desative primeiro as tarefas agendadas habilitadas',
  'capacityChoice.blocked.scheduled_tasks_unknown':
    'Não foi possível ler as tarefas agendadas',
  'capacityChoice.capacity': (v) => `Capacidade ACP: ${v?.used} / ${v?.limit}`,
  'capacityChoice.sessions': (v) => `Sessões carregadas: ${v?.count}`,
  'capacityChoice.queued': (v) => `${v?.count} em fila`,
  'capacityChoice.outcome': (v) =>
    `Sessões encerradas: ${v?.closed}. Restantes: ${v?.remaining}.`,
  'footnotes.note': (v) => `Nota ${v?.number ?? ''}`,
  'footnotes.references': (v) => `Ver ${v?.count ?? ''} referências`,
  'footnotes.preview': 'Prévia da referência',
  'footnotes.previous': 'Referência anterior',
  'footnotes.next': 'Próxima referência',
  'footnotes.citations': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'citação' : 'citações'}`,
  'daemon.connection.paused':
    'Não foi possível acessar o serviço. A atualização automática foi pausada enquanto se reconecta.',
  'daemon.connection.offline':
    'Você está atualmente desconectado. A conexão será restaurada automaticamente assim que você voltar online.',
  'daemon.connection.authRequired':
    'A autenticação do serviço falhou. Verifique suas credenciais; a atualização automática foi pausada.',
  'daemon.connection.unavailable': 'Não foi possível acessar o serviço.',
  'localControl.connectionRetry':
    'A conexão foi interrompida. Tente novamente para atualizar o código QR.',
  'daemon.connection.retry': 'Tentar conexão',
  'hooksApproval.title': 'Este projeto deseja executar hooks',
  'hooksApproval.description':
    'Os hooks deste projeto, definidos em .qwen/settings.json, executam comandos no seu computador. Eles ficam desativados até você aprovar esta configuração exata. Qualquer alteração nos hooks ou no arquivo .env do projeto solicitará uma nova aprovação.',
  'hooksApproval.scopeNote':
    'Aprovar registros é uma decisão apenas para este projeto. Se a confiança de pasta estiver habilitada e esta pasta não for confiável, os ganchos permanecerão desabilitados até que a pasta seja confiável.',
  'hooksApproval.approve': 'Aprovar ganchos',
  'hooksApproval.reject': 'Manter desativado',
  'hooksApproval.failed':
    'A decisão não pôde ser salva. Nada mudou; tente novamente.',
  'daemon.capacity.exhausted':
    'O serviço atingiu o limite de capacidade concorrente e não pode iniciar esta sessão. Tente novamente mais tarde ou cancelue esta operação.',
  'managed.title': 'Agentes Gerenciados',
  'managed.executionMode': 'Modo de execução',
  'workspace.executionDaemon': 'Local (daemon)',
  'workspace.executionManaged': 'Gerenciado (Agente Gerenciado)',
  'workspace.executionHint':
    'Novas tarefas neste espaço de trabalho usam o serviço selecionado.',
  'managed.localMode': 'Local',
  'managed.managedMode': 'Gerenciado',
  'managed.sessions': 'Sessões gerenciadas',
  'managed.conversation': 'Conversa gerenciada',
  'managed.new': 'Nova tarefa gerenciada',
  'managed.refresh': 'Atualizar',
  'managed.empty': 'Ainda não há tarefas gerenciadas.',
  'managed.loading': 'Carregando…',
  'managed.toolDetails.inputTooLarge':
    'Os argumentos são grandes demais para exibir.',
  'managed.toolDetails.mediaOmitted':
    'As imagens e arquivos no resultado não são exibidos.',
  'managed.listLoadFailed': 'Não foi possível carregar as sessões gerenciadas.',
  'managed.listRetry': 'Tentar carregar as sessões novamente',
  'managed.errorDetails': (v) =>
    ` HTTP ${v?.status ?? ''} · ${v?.code ?? ''}${v?.requestId ? ` · ID da solicitação: ${v.requestId}` : ''}`,
  'managed.todo.loadedWindow': 'Da transcrição da sessão carregada.',
  'managed.more': 'Carregar mais',
  'managed.titleSearch': 'Buscar títulos de sessões',
  'managed.titleSearchPlaceholder': 'Filtrar pelo título…',
  'managed.searchTruncated':
    'Exibindo as correspondências principais. Refine sua busca para ver mais.',
  'managed.prompt': 'Enviar mensagem ao agente gerenciado',
  'managed.queue.title': 'Mensagens em fila',
  'managed.queue.paused': 'Suspensa',
  'managed.queue.resume': 'Continuar enviando',
  'managed.queue.edit': 'Editar',
  'managed.queue.withdraw': 'Sacar',
  'managed.queue.discard': 'Remover da fila',
  'managed.queue.unknownDelivery':
    'A entrega não foi confirmada. Remover impede que esta mensagem bloqueie a fila, mas não desfaz nenhuma entrada já recebida. Continue enviando explicitamente depois.',
  'managed.queue.save': 'Salvar',
  'managed.queue.cancelEdit': 'Cancelar edição',
  'managed.queue.waiting': 'Aguardando inserir',
  'managed.queue.claimed': 'Preparando entrega',
  'managed.queue.blocked': 'A entrega precisa de recuperação',
  'managed.queue.imagesIdleOnly':
    'Espere o turno atual terminar antes de enviar imagens.',
  'managed.acp.attachments.imageUnsupported':
    'Anexos de imagem não são suportados nesta sessão.',
  'managed.acp.attachments.fileUnsupported':
    'Anexos de arquivo não são suportados nesta sessão.',
  'managed.acp.attachments.fileNotUtf8': (v) =>
    `O anexo de arquivo "${v?.name ?? ''}" não pode ser enviado como texto UTF-8.`,
  'managed.queue.placeholder': 'Adicione orientações ao turno em andamento',
  'managed.runtime': 'Ambiente',
  'managed.unavailable':
    'Agentes gerenciados não estão disponíveis neste daemon.',
  'managed.send': 'Enviar',
  'managed.sending': 'Enviando…',
  'managed.elapsed': (v) => `${v?.seconds ?? 0} segundos decorridos`,
  'managed.runningHint':
    'Esta rodada está em andamento. O envio de outra mensagem está suspenso.',
  'managed.retry': 'Tente novamente o mesmo pedido',
  'managed.cancel': 'Cancelar rodada',
  'managed.uncertain':
    'A mensagem anterior não foi confirmada como enviada. A nova tentativa reutiliza o mesmo pedido e não será executada duas vezes.',
  'managed.pendingElsewhere':
    'Outra conversa tem um pedido não confirmado. Volte a ela antes de enviar uma nova mensagem.',
  'managed.openPendingOwner': 'Abra a conversa original',
  'managed.discard': 'Descartar esta solicitação',
  'managed.pendingRestoreFailed':
    'A solicitação pendente não pode ser restaurada e pode já ter sido enviada. Verifique a sessão antes de descartar este registro pendente.',
  'managed.pendingDiscardFailed':
    'Não foi possível descartar esta solicitação. O armazenamento do navegador está indisponível. Tente novamente ou recarregue a página.',
  'managed.discarded':
    'Solicitação descartada. O rascunho voltou para o compositor.',
  'managed.newRequired': 'Inicie uma nova tarefa para enviar outra mensagem.',
  'managed.truncated': '[Detalhes truncados]',
  'managed.actions.title': 'Solicitações pendentes',
  'managed.actions.root': 'Esta sessão',
  'managed.actions.child': (v) => `Sessão filha · ${v?.session}`,
  'managed.actions.childSource': 'Solicitação de sessão filha',
  'managed.actions.question': 'Pergunta',
  'managed.actions.permission': 'Permissão',
  'managed.actions.expired': 'Vencida',
  'managed.actions.expires': (v) => `Vence em ${v?.time}`,
  'managed.question.other': 'Outra resposta',
  'managed.question.expired':
    'Esta pergunta expirou. Recarregue para verificar a sessão.',
  'managed.question.tooLarge':
    'Mantenha cada resposta de texto com até 8192 caracteres e todas as respostas com até 32 KiB.',
  'managed.question.failed':
    'A resposta não pôde ser confirmada. Tente novamente com as mesmas respostas ou recarregue para verificar o status.',
  'managed.question.forbidden':
    'Somente o proprietário da Sessão ou um operador do Espaço de Trabalho pode responder a estas perguntas.',
  'managed.approval.failed':
    'A resposta de aprovação não pôde ser confirmada. Tente novamente com a mesma opção ou recarregue para verificar o status.',
  'managed.approval.loadFailed':
    'Não foi possível carregar as solicitações pendentes.',
  'managed.approval.refreshFailed':
    'Não foi possível atualizar as solicitações pendentes.',
  'managed.approval.retry': 'Tentar novamente para carregar as solicitações',
  'managed.approval.forbidden':
    'Somente o proprietário da Sessão ou um operador do espaço de trabalho pode responder a esta aprovação.',
  'managed.approval.argumentsUnavailable':
    'Os argumentos da ferramenta não estão disponíveis para esta aprovação.',
  'managed.approval.previewComplete': (v) =>
    `Prévia de entrada: ${v?.bytes ?? 0} bytes.`,
  'managed.approval.previewTruncated': (v) =>
    `Prévia de entrada truncada. Entrada completa: ${v?.bytes ?? 0} bytes.`,
  'managed.result.range': (v) => `Bytes ${v?.start}–${v?.end} de ${v?.total}`,
  'managed.result.outputs': 'Saídas',
  'managed.result.view': 'Ver saída',
  'managed.result.empty': 'Nenhuma saída publicada ainda.',
  'managed.result.description':
    'Leia a saída salva sem executar o comando novamente.',
  'managed.result.preview': 'Pré-visualização aprovada',
  'managed.result.previewTruncated':
    'Pré-visualização cortada; isso não significa que a saída capturada está incompleta.',
  'managed.result.execution.success': 'Comando executado com sucesso',
  'managed.result.execution.error': 'Comando falhou',
  'managed.result.execution.cancelled': 'Comando cancelado',
  'managed.result.execution.not_started': 'Comando não executado',
  'managed.result.capture.complete': 'Captura concluída',
  'managed.result.capture.partial': 'Captura incompleta',
  'managed.result.capture.unavailable': 'Captura indisponível',
  'managed.result.capture.none': 'Nenhuma captura',
  'managed.result.delivery.pending': 'Salvando saída',
  'managed.result.delivery.committed': 'Saída salva',
  'managed.result.delivery.blocked': 'Entrega da saída bloqueada',
  'managed.result.forbidden':
    'A saída original não está disponível para sua conta.',
  'managed.result.unavailable':
    'Os bytes salvos estão atualmente indisponíveis.',
  'managed.result.downloadUnsupported':
    'Este navegador precisa de uma integração com o host para salvar um download em streaming.',
  'managed.result.previous': 'Página anterior',
  'managed.result.next': 'Próxima página',
  'managed.result.expired': 'Esta revisão de saída expirou.',
  'managed.result.changed':
    'Esta revisão da saída foi alterada. Atualize para selecionar a revisão atual.',
  'managed.result.reading': 'Lendo saída…',
  'managed.result.emptyStream': 'Saída vazia (0 bytes)',
  'managed.result.close': 'Fechar saída',
  'managed.result.refresh': 'Atualizar saída',
  'managed.result.catalog.itemId': 'ID do item',
  'managed.result.catalog.turnId': 'ID de turno',
  'managed.result.catalog.reasonCode': 'Código de motivo',
  'managed.result.catalog.stdoutArtifact': 'artefato stdout',
  'managed.result.catalog.noStdoutArtifact': 'Nenhum artefato stdout',
  'managed.phase.created': 'Criado',
  'managed.creationSkillsFromSettings':
    'As Habilidades ativadas na página Habilidades são adicionadas a novas sessões Gerenciadas. As sessões existentes mantêm suas Habilidades originais.',
  'managed.creationSkillsSourceChanged':
    'A fonte de Habilidades foi alterada. Tente novamente com a fonte selecionada.',
  'managed.creationSkillsUnavailable':
    'As Habilidades ativadas não puderam ser carregadas para esta sessão Gerenciada.',
  'managed.workspaceCreateTitle': 'Criar uma sessão no espaço de trabalho',
  'managed.workspaceLabel': 'Espaço de trabalho',
  'managed.modelPreset': 'Modelo / preset de agente',
  'managed.modelDefault': 'Model padrão do servidor',
  'managed.modelPinned':
    'Escolha o modelo inicial e o preset do Agent. Conversas suportadas podem mudar de modelo enquanto estiverem ociosas.',
  'managed.workspaceChoose': 'Escolher um espaço de trabalho',
  'managed.workspaceDirectory': 'Diretório relativo',
  'managed.workspaceWorkingDirectory': 'Diretório de trabalho',
  'managed.workspaceWorkingDirectoryDescription':
    'Escolha onde esta sessão começa dentro do espaço de trabalho. Use . para a raiz do espaço de trabalho.',
  'managed.cwd.path': 'Diretório relativo à raiz do espaço de trabalho',
  'managed.workspaceCreate': 'Criar sessão',
  'managed.workspaceBound': 'Espaço de trabalho vinculado',
  'managed.workspaceExecutionUnavailable':
    'O espaço de trabalho está vinculado. Não é possível enviar mensagens nesta sessão.',
  'managed.workspaceSharedFiles':
    'Sessões no mesmo espaço de trabalho compartilham arquivos. A disponibilidade dos diretórios é verificada antes da execução.',
  'managed.workspaceEmpty':
    'Nenhum espaço de trabalho legível está disponível.',
  'managed.newWorkspaceTitle': 'Novo espaço de trabalho',
  'managed.modelFixed':
    'O modelo é fixo para esta tarefa. Inicie uma nova tarefa para escolher outro modelo.',
  'managed.approvalChange.loading': 'Carregando políticas de aprovação…',
  'managed.approvalChange.optionsError':
    'Não foi possível carregar as políticas de aprovação.',
  'managed.approvalChange.reload': 'Recarregar políticas',
  'managed.approvalChange.nextTurn':
    'Alterações na política de aprovação valem para a próxima rodada.',
  'managed.approvalChange.live':
    'Alterações na política de aprovação valem para chamadas de ferramenta subsequentes nesta rodada.',
  'managed.approvalChange.changing': 'Alterando a política de aprovação…',
  'managed.approvalChange.unconfirmed':
    'A mudança de aprovação não foi confirmada. Continue confirmando o pedido original.',
  'managed.approvalChange.confirm': 'Continuar confirmando',
  'managed.approvalChange.busy':
    'Conclua a rodada atual ou a recuperação antes de alterar a política de aprovação.',
  'managed.approvalChange.storage':
    'O armazenamento da sessão do navegador não está disponível. A mudança de aprovação não foi enviada.',
  'managed.approvalChange.conflict':
    'A política de aprovação foi alterada em outro lugar. Revise a seleção atual.',
  'managed.approvalChange.failed':
    'A alteração de aprovação foi recusada. Revise as políticas disponíveis.',
  'managed.permissionRules.title': 'Regras de permissão',
  'managed.permissionRules.description':
    'As regras pertencem a esta conversa. Edite quando estiver ocioso. Negar tem prioridade, e o Pedido explícito sempre exige sua aprovação, inclusive no YOLO.',
  'managed.permissionRules.syntax':
    'Uma regra por linha: Read, Bash(git status*), WebFetch(domain:example.com) ou mcp__server__tool. Regras de caminho não são suportadas. Até 64 em Allow, 32 cada em Ask e Deny, e 64 no total.',
  'managed.permissionRules.allow': 'Permitir',
  'managed.permissionRules.ask': 'Perguntar sempre',
  'managed.permissionRules.deny': 'Negar',
  'managed.permissionRules.invalid':
    'Verifique a sintaxe da regra, duplicatas e limites: 512 bytes UTF-8 por regra, 8 KiB no total.',
  'managed.permissionRules.clear': 'Limpar regras',
  'managed.permissionRules.save': 'Salvar regras',
  'managed.model.loading': 'Carregando modelos disponíveis…',
  'managed.model.optionsError':
    'Não foi possível carregar os modelos disponíveis.',
  'managed.model.reload': 'Recarregar modelos',
  'managed.model.nextTurn':
    'Sua próxima mensagem usará o modelo selecionado. Uma tarefa já em execução mantém seu modelo; o histórico da conversa é preservado.',
  'managed.model.changing': 'Alterando modelo…',
  'managed.model.busy':
    'As alterações no modelo estão temporariamente indisponíveis para esta sessão. Tente novamente em breve.',
  'managed.model.conflict':
    'O modelo foi alterado. Revise a seleção atual e tente novamente.',
  'managed.model.failed':
    'Não foi possível alterar o modelo. Verifique a seleção atual e tente novamente.',
  'managed.approvalOptionsLoading': 'Carregando modos de aprovação…',
  'managed.approvalOptionsLoadFailed':
    'Não foi possível carregar os modos de aprovação.',
  'managed.approvalOptionsInvalid':
    'O serviço retornou modos de apoio não suportados.',
  'managed.approvalFixed':
    'Esta sessão não suporta alterar sua política de aprovação.',
  'managed.newWorkspaceDescription':
    'Escolha um diretório de projeto existente, ou nomeie um novo espaço de trabalho vazio.',
  'managed.workspaceDirectoryRoot': 'Diretórios autorizados',
  'managed.localDirectoryHint':
    'Escolha um projeto existente neste computador. A configuração do espaço de trabalho é automática.',
  'managed.workspaceDirectoryHint':
    'Escolha um projeto existente no host de execução dentro desta raiz autorizada.',
  'managed.workspaceChooseDirectory': 'Escolher diretório existente',
  'managed.workspaceDirectoryScope':
    'Escolha um diretório dentro da raiz selecionada.',
  'managed.newWorkspaceName': 'Nome do espaço de trabalho',
  'managed.newWorkspaceNameInvalid':
    'Use um nome de 1 a 128 caracteres sem caracteres de controle.',
  'managed.newWorkspaceCreate': 'Criar espaço de trabalho',
  'managed.newWorkspaceCreating': 'Criando espaço de trabalho…',
  'managed.newWorkspaceUncertain':
    'A criação ainda não foi confirmada. Tente novamente para verificar o mesmo espaço de trabalho, ou abandone a confirmação local para começar do zero. Abandonar não exclui um espaço de trabalho que já pode existir.',
  'managed.newWorkspaceResume': 'Retomar criação do espaço de trabalho',
  'managed.newWorkspaceClose': 'Fechar',
  'managed.workspaceUnsupported':
    'Este serviço não suporta vinculação de Espaço de Trabalho.',
  'managed.workspacePermission':
    'Você não tem permissão para descobrir Espaços de Trabalho.',
  'managed.workspaceLoadFailed':
    'Não foi possível carregar os Espaços de Trabalho.',
  'managed.workspaceStorageUnavailable':
    'O armazenamento da sessão do navegador está indisponível. A criação não pode começar com segurança.',
  'managed.workspaceUncertain':
    'A criação não foi confirmada. Tente novamente o pedido salvo ou leia a sessão salva.',
  'managed.workspaceRetryRead': 'Tentar reler a sessão',
  'managed.workspaceSessionId': 'ID da sessão',
  'managed.workspaceProtocolError': (v) =>
    `A sessão ${v?.sessionId ?? ''} foi criada, mas não foi possível confirmar o vínculo com o espaço de trabalho.`,
  'managed.workspaceAbandon': 'Abandonar confirmação local',
  'managed.workspaceAbandonWarning':
    'A sessão vazão original pode ainda existir. Abandonar este registro não a exclui.',
  'managed.workspaceAbandonInputWarning':
    'Uma sessão com esta entrada pode já existir ou estar em execução. Abandonar este registro não a cancela. Enviá-la novamente inicia um novo pedido e pode repetir seus efeitos.',
  'managed.workspaceSwitchTitle': 'Trocar de espaço de trabalho?',
  'managed.workspaceSwitchDescription':
    'A troca redefine o diretório relativo para a raiz do espaço de trabalho.',
  'managed.workspaceKeep': 'Manter seleção',
  'managed.workspaceSwitch': 'Alternar',
  'managed.phase.admitted': 'Aceito',
  'managed.phase.runtime_starting': 'Preparando ambiente',
  'managed.phase.agent_running': 'Pensando / respondendo',
  'managed.phase.waiting_runtime': 'Aguardando ambiente',
  'managed.phase.tool_running': 'Executando ferramenta',
  'managed.phase.cancelling': 'Cancelando',
  'managed.phase.completed': 'Concluído',
  'managed.phase.failed': 'Falhou',
  'managed.phase.cancelled': 'Cancelado',
  'managed.runtime.unknown': 'Desconhecido',
  'managed.runtime.starting': 'Preparando',
  'managed.runtime.ready': 'Pronto',
  'managed.runtime.failed': 'Falha na preparação',
  'git.currentBranch': (v) => `Branch Git atual: ${v?.branch ?? ''}`,
  'git.detached': 'HEAD desvinculado',
  'git.clean': 'Árvore de trabalho limpa',
  'git.operation.merge': 'Fundindo',
  'git.operation.rebase': 'Rebaseando',
  'git.operation.cherry-pick': 'Aplicando cherry-pick',
  'git.operation.revert': 'Revertendo',
  'git.operation.bisect': 'Bisectando',
  'git.conflicted': (v) => `${v?.count ?? 0} conflitado`,
  'git.staged': (v) => `${v?.count ?? 0} marcado`,
  'git.unstaged': (v) => `${v?.count ?? 0} modificado`,
  'git.untracked': (v) => `${v?.count ?? 0} não rastreado`,
  'git.ahead': (v) => `${v?.count ?? 0} à frente`,
  'git.behind': (v) => `${v?.count ?? 0} atrás`,
  'git.stash': (v) => `${v?.count ?? 0} armazenado`,
  'branchPicker.label': 'Git',
  'branchPicker.search': 'Buscar branches e ações',
  'branchPicker.loading': 'Carregando branches…',
  'branchPicker.noBranches': 'Nenhum branch',
  'branchPicker.noTags': 'Nenhuma tag',
  'branchPicker.action.pull': 'Atualizar projeto',
  'branchPicker.action.push': 'Enviar',
  'branchPicker.action.commit': 'Commit',
  'branchPicker.action.newBranch': 'Novo branch…',
  'branchPicker.action.checkoutRef': 'Etiqueta ou Revisão…',
  'branchPicker.action.viewChanges': 'Ver alterações',
  'branchPicker.action.worktrees': 'Árvores de trabalho…',
  'branchPicker.action.createBranchHere': 'Criar branch aqui',
  'branchPicker.action.handoffToLocal': 'Transferir para local',
  'branchPicker.action.moveToWorktree': 'Mover para árvore de trabalho',
  'branchPicker.moveToWorktreeHint':
    'Suas alterações ainda não incluídas em um commit no checkout local são mantidas; transferir novamente exige um checkout local limpo.',
  'branchPicker.action.history': 'Histórico',
  'branchPicker.newBranchPlaceholder': 'Nome do ramo',
  'branchPicker.createBranchPlaceholder': 'Novo nome do ramo',
  'branchPicker.invalidBranchName':
    'Nome do ramo inválido — evite espaços, ~, ^, :, ? * e - no início',
  'branchPicker.checkoutRefPlaceholder': 'Nome da tag ou SHA do commit',
  'branchPicker.section.recent': 'Recentes',
  'branchPicker.section.local': 'Local',
  'branchPicker.section.remote': 'Remoto',
  'branchPicker.section.tags': 'Tags',
  'branchPicker.checkedOut': (v) => `Retirado ${v?.branch ?? ''}`,
  'branchPicker.createdBranch': (v) => `Cramo criado ${v?.branch ?? ''}`,
  'branchPicker.pushSuccess': 'Envio concluído com sucesso',
  'branchPicker.pullSuccess': 'Atualização concluída com sucesso',
  'branchPicker.pullBlocked':
    'Atualização bloqueada por alterações ainda não incluídas em um commit',
  'branchPicker.pullStash': 'Desfazer alterações e atualizar',
  'branchPicker.pullDiscard': 'Descartar alterações e atualizar…',
  'branchPicker.pullDiscardConfirm':
    'Descartar TODAS as alterações ainda não incluídas em um commit (incluindo arquivos não rastreados)? Isso não pode ser desfeito.',
  'branchPicker.pullDiscardGo': 'Descartar e Atualizar',
  'branchPicker.pullStashConflict': (v) =>
    `Atualizado, mas falhou ao restaurar suas alterações pendentes no stash. Elas estão preservadas na entrada do stash ${String(v?.sha ?? '').slice(0, 12) || '(see git stash list)'} — resolva quaisquer marcadores de conflito e depois restaure manualmente.`,
  'branchPicker.checkoutBlocked':
    'Alternativa bloqueada por alterações ainda não incluídas em um commit',
  'branchPicker.checkoutStash': 'Salvar Alterações e Alternar',
  'branchPicker.checkoutDiscard': 'Descartar Alterações e Alternar…',
  'branchPicker.checkoutDiscardGo': 'Descartar e Alternar',
  'branchPicker.checkoutStashKept': (v) =>
    `Alterado para ${v?.branch ?? ''}. Suas alterações locais estão preservadas na entrada do stash ${String(v?.sha ?? '').slice(0, 12) || '(see git stash list)'} — restaure-as com git stash apply quando desejar.`,
  'branchPicker.cancel': 'Cancelar',
  'branchPicker.hint.upToDate': 'Atualizado',
  'branchPicker.hint.noUpstream': 'Sem upstream',
  'branchPicker.hint.upstreamGone': 'Upstream removido',
  'branchPicker.hint.behindDirty': (v) =>
    `↓${v?.count ?? 0} · alterações ainda não incluídas em um commit`,
  'branchPicker.hint.setsUpstream': 'Define upstream no push',
  'branchPicker.hint.createsPushBranch': (v) => `Cria ${v?.target ?? ''}`,
  'branchPicker.hint.aheadBehind': (v) =>
    `↑${v?.ahead ?? 0} ↓${v?.behind ?? 0} · divergido`,
  'branchPicker.hint.nothingToPush': 'Nada para enviar',
  'branchPicker.hint.noChanges': 'Sem alterações',
  'branchPicker.hint.changes': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'alterar' : 'alterações'}`,
  'branchPicker.hint.changesUntracked': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'alterar' : 'alterações'} (${v?.untracked ?? 0} não rastreado)`,
  'branchPicker.action.manageRemotes': 'Gerenciar Remotos…',
  'branchPicker.remotes.title': 'Remotos',
  'branchPicker.remotes.back': 'Voltar para os ramos',
  'branchPicker.remotes.loading': 'Carregando remotos…',
  'branchPicker.remotes.empty': 'Nenhum remoto configurado',
  'branchPicker.remotes.noMatches': 'Nenhum remoto corresponde à busca',
  'branchPicker.remotes.namePlaceholder': 'Nome do remoto',
  'branchPicker.remotes.urlPlaceholder': 'URL do remoto',
  'branchPicker.remotes.add': 'Adicionar',
  'branchPicker.remotes.remove': (v) => `Remover ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.removeConfirm': 'Confirmar',
  'branchPicker.remotes.removeConfirmFor': (v) =>
    `Confirmar a remoção de ${v?.['name'] ?? ''}${v?.extras ? ` (${v.extras})` : ''}`,
  'branchPicker.remotes.invisibleName': '(nome invisível)',
  'branchPicker.remotes.hiddenChars': '(caracteres ocultos)',
  'branchPicker.remotes.lookalikeName': '(nome parecido)',
  'branchPicker.remotes.searchPlaceholder': 'Buscar remotos',
  'branchPicker.remotes.urlTooltipFetch': (v) => `obter: ${v?.url ?? ''}`,
  'branchPicker.remotes.urlTooltipPush': (v) => `enviar: ${v?.url ?? ''}`,
  'branchPicker.remotes.promisor': 'clone parcial',
  'branchPicker.remotes.partialClone': (v) => `clone parcial (${v?.filter})`,
  'branchPicker.remotes.customRefspec': 'refspec personalizado',
  'branchPicker.remotes.extraUrls': (v) =>
    `+${v?.count ?? 0} ${v?.count === 1 ? 'URL' : 'URLs'}`,
  'branchPicker.remotes.otherSettings': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'outra configuração' : 'outras configurações'}`,
  'branchPicker.remotes.added': (v) => `Adicionado remoto ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.removed': (v) => `Removido remoto ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.invalidInput':
    'Digite um nome e URL de remoto (sem prefixo -)',
  'gitCommit.title': 'Commit',
  'gitCommit.messagePlaceholder':
    'Mensagem do commit (⌘/Ctrl+Enter para fazer commit)',
  'gitCommit.generating': 'Gerando mensagem do commit…',
  'gitCommit.genFailed': 'Falha na geração automática — escreva sua mensagem',
  'gitCommit.prLogUnavailable':
    'Não foi possível carregar os commits para a branch base selecionada.',
  'gitCommit.prPushFirst':
    'Envie sua branch para um remoto antes de criar um pull request.',
  'gitCommit.commit': 'Fazer commit',
  'gitCommit.commitAndPush': 'Fazer commit e enviar',
  'gitCommit.createPr': 'Criar pull request',
  'gitCommit.prTitlePlaceholder': 'Título do pull request',
  'gitCommit.prBodyPlaceholder': 'Descrição (opcional)',
  'gitCommit.prEdit': 'Editar',
  'gitCommit.prPreview': 'Pré-visualizar',
  'gitCommit.prSubmit': 'Criar',
  'gitCommit.prCreated': (v) => `Pull request #${v?.number ?? ''} criado`,
  'gitCommit.commitSuccess': (v) => `Commit ${v?.sha ?? ''} criado`,
  'gitCommit.commitPushSuccess': (v) =>
    `Commit ${v?.sha ?? ''} criado e enviado`,
  'gitCommit.commitSuccessPushFailed': (v) =>
    `Commit ${v?.sha ?? ''} criado — falha no envio: ${v?.error ?? 'desconhecido'}`,
  'branchSelect.baseBranch': 'Ramal base',
  'branchSelect.search': 'Buscar ramos…',
  'branchSelect.loading': 'Carregando…',
  'branchSelect.noMatches': 'Nenhum correspondente',
  'branchSelect.error': 'Falha ao carregar ramos',
  'branchSelect.retry': 'Tentar novamente',
  'branchSelect.local': 'local',
  'gitDiff.title': 'Alterações',
  'managed.gitChanges.title': 'Alterações da sessão',
  'managed.gitIndex': 'Estagiar e enviar',
  'managed.gitRefs': 'Ramos e remotos',
  'managed.gitIndex.commitAria': 'Enviar alterações',
  'managed.gitIndex.changes': 'Alterações',
  'managed.gitIndex.updating': 'Atualizando alterações…',
  'managed.gitIndex.verifyFailed':
    'Não foi possível verificar as alterações. Recarregue para verificar o estado atual.',
  'managed.gitRetry': 'Tentar novamente',
  'managed.gitIndex.empty': 'Sem alterações.',
  'managed.gitIndex.stage': 'Stage',
  'managed.gitIndex.unstage': 'Desfazer stage',
  'managed.gitIndex.allStaged': 'Todas as alterações no stage',
  'managed.gitIndex.previewRequired':
    'Commit indisponível: a prévia completa do texto é obrigatória.',
  'managed.gitIndex.authorName': 'Nome do autor e do committer',
  'managed.gitIndex.email': 'E-mail para este commit',
  'managed.gitIndex.message': 'Mensagem do commit',
  'managed.gitIndex.confirm':
    'Confirmo todas as alterações no stage e esta identidade de uso único.',
  'managed.gitIndex.commitButton': 'Fazer commit das alterações no stage',
  'managed.gitRefs.branches': 'Branches',
  'managed.gitRefs.updating': 'Atualizando…',
  'managed.gitRefs.verifyFailed':
    'Não foi possível verificar o estado do repositório. Atualize antes de continuar.',
  'managed.gitRefs.noAttachedHead':
    'Alterações de ramos indisponíveis sem um HEAD anexado.',
  'managed.gitRefs.ahead': 'À frente',
  'managed.gitRefs.behind': 'Atrás',
  'managed.gitRefs.noUpstream': 'Sem upstream',
  'managed.gitRefs.current': 'Atual',
  'managed.gitRefs.inUse': 'Em uso',
  'managed.gitRefs.switch': 'Alternar',
  'managed.gitRefs.switchTo': 'Alternar para',
  'managed.gitRefs.createBranch': 'Criar branch',
  'managed.gitRefs.newBranchAria': 'Nova branch',
  'managed.gitRefs.branchNamePlaceholder': 'Nome da branch',
  'managed.gitRefs.remotes': 'Remotos',
  'managed.gitRefs.noRemotes': 'Nenhum remoto',
  'managed.gitRefs.removeRemote': 'Remover remoto',
  'managed.gitRefs.urlHidden': 'URL oculta',
  'managed.gitRefs.remoteName': 'Nome do remoto',
  'managed.gitRefs.remoteNamePlaceholder': 'Nome do novo ou existente remoto',
  'managed.gitRefs.githubUrl': 'URL do GitHub',
  'managed.gitRefs.updateRemote': 'Atualizar remoto',
  'managed.gitRefs.addRemote': 'Adicionar remoto',
  'managed.gitCancel': 'Cancelar',
  'managed.gitConfirm': 'Confirmar',
  'managed.gitIndex.nameHelp':
    '1 a 128 caracteres; sem espaços nas bordas, pontos, aspas, vírgulas, dois-pontos, ponto e vírgula ou barras invertidas, e sem colchetes angulares ou caracteres de controle/bidi.',
  'managed.gitIndex.emailHelp':
    'E-mail válido de até 254 caracteres, sem nome de exibição ou espaços.',
  'managed.gitIndex.messageConfirmHelp':
    'Digite uma mensagem não vazia (até 8192 caracteres) e marque a caixa de confirmação para fazer o commit.',
  'managed.gitRefs.nameUnsupported':
    'Este nome está fora da gramática da API Git gerenciada e não pode ser alterado aqui.',
  'managed.gitRevoked':
    'O servidor rejeitou permissão para um desses controles de escrita. Os controles não permitidos estão ocultos; os rascunhos e o estado de retry são mantidos.',
  'managed.gitRecheck': 'Verificar permissão novamente',
  'managed.gitRefs.urlHelp':
    'Use uma URL HTTPS do GitHub como https://github.com/owner/repo (sem credenciais, query ou fragmento).',
  'managed.gitChanges.download': 'Baixar alteração',
  'managed.gitChanges.preparing': 'Preparando alteração…',
  'managed.gitChanges.summary': (v) =>
    `Alterações desde ${v?.base} · ${v?.count} ${v?.count === 1 ? 'arquivo' : 'arquivos'}`,
  'managed.gitChanges.empty': 'Sem alterações',
  'managed.gitChanges.tooLarge':
    'O resultado é muito grande. Reduza as alterações e atualize.',
  'managed.gitChanges.binary': 'Patch indisponível para alterações binárias.',
  'managed.gitChanges.error':
    'Alterações de sessão indisponíveis. Atualize para tentar novamente.',
  'managed.gitChanges.exportError':
    'Patch indisponível. Atualize para tentar novamente.',
  'gitDiff.summary': (v) =>
    `${v?.count ?? 0} arquivos · +${v?.added ?? 0} −${v?.removed ?? 0}`,
  'gitDiff.loading': 'Carregando alterações…',
  'gitDiff.empty': 'Nenhuma alteração no espaço de trabalho',
  'gitDiff.unavailable':
    'O Git não está disponível para este espaço de trabalho',
  'gitDiff.error': 'Falha ao carregar alterações',
  'gitDiff.binary': 'Binário',
  'gitDiff.untracked': 'Não rastreado',
  'gitDiff.deleted': 'Excluído',
  'gitDiff.noDiff': 'Nenhuma alteração para exibir',
  'gitDiff.fileError': 'Falha ao carregar esta diferença',
  'gitDiff.truncated':
    'Diferença truncada — o arquivo é muito grande para exibir por completo',
  'gitDiff.hidden': (v) => `Arquivos adicionais não exibidos: ${v?.count ?? 0}`,
  'gitDiff.expand': (v) => `Exibir alterações para ${v?.path ?? 'arquivo'}`,
  'gitDiff.collapse': (v) => `Esconder alterações para ${v?.path ?? 'arquivo'}`,
  'gitMode.title': 'Modo Git',
  'gitMode.current': 'Ramificação atual',
  'gitMode.currentDesc': (v) =>
    `Desenvolver diretamente em ${v?.branch ?? 'main'}`,
  'gitMode.branch': 'Nova ramificação',
  'gitMode.branchDesc': (v) =>
    `Criar uma nova ramificação a partir de ${v?.branch ?? 'main'}`,
  'gitMode.branchPlaceholder': 'recursos/minha-recursos',
  'gitMode.branchLabel': 'Nome do ramo',
  'gitMode.branchConflictWarning':
    'Só uma sessão de ramo por espaço de trabalho por vez',
  'gitMode.branchHint': 'Altera a diretório de trabalho para um novo ramo',
  'gitMode.branchInvalidName': 'Nome de ramo inválido',
  'gitMode.worktree': 'Árvore de trabalho',
  'gitMode.worktreeDesc':
    'Cria uma cópia isolada ao enviar sua primeira mensagem',
  'gitMode.confirmBranch': 'Criar ramo',
  'gitMode.worktreeBaseRefLabel': 'Referência base',
  'gitMode.worktreeBaseRefPlaceholder': 'origin/main',
  'gitMode.worktreeHint':
    'Deixe a base em branco para selecioná-la automaticamente, ou digite HEAD para o commit atual. Deixe o ramo em branco para uma verificação desvinculada.',
  'gitMode.confirmWorktree': 'Criar espaço de trabalho',
  'gitMode.resetToCurrent': 'Redefinir para a branch atual',
  'gitLog.title': 'Histórico',
  'gitLog.subtitle': (v) => `${v?.count ?? 0} commits`,
  'gitLog.loading': 'Carregando histórico…',
  'gitLog.empty': 'Ainda não há commits',
  'gitLog.unavailable': 'Este espaço de trabalho não tem Git disponível',
  'gitLog.error': 'Falha ao carregar o histórico',
  'gitLog.loadMore': 'Carregar mais',
  'gitLog.loadingMore': 'Carregando…',
  'gitLog.files': (v) =>
    `${v?.count ?? 0} arquivo · +${v?.added ?? 0} −${v?.removed ?? 0}`,
  'gitLog.detailError': 'Falha ao carregar os detalhes do commit',
  'gitLog.hidden': (v) => `${v?.count ?? 0} mais arquivo(s) não exibido(s)`,
  'gitLog.copySha': (v) => `Copiar commit ${v?.sha ?? ''}`,
  'gitLog.allBranches': 'Todas as ramificações',
  'gitLog.search': 'Buscar mensagem, autor ou hash',
  'gitLog.noMatches': 'Nenhum commit corresponde',
  'gitWorktrees.title': 'Worktrees',
  'gitWorktrees.subtitle': (v) => `${v?.count ?? 0} worktrees`,
  'gitWorktrees.loading': 'Carregando worktrees…',
  'gitWorktrees.error': 'Falha ao carregar worktrees',
  'gitWorktrees.unavailable':
    'O Git não está disponível para este espaço de trabalho',
  'gitWorktrees.empty': 'Nenhuma worktree',
  'gitWorktrees.noMatches': 'Nenhuma worktree corresponde à busca',
  'gitWorktrees.newSession': 'Nova sessão na worktree…',
  'gitWorktrees.main': 'main',
  'gitWorktrees.current': 'este espaço de trabalho',
  'gitWorktrees.detached': 'HEAD desvinculado',
  'gitWorktrees.bare': 'Repositório bare',
  'gitWorktrees.locked': 'travado',
  'gitWorktrees.prunable': 'desatualizado',
  'gitWorktrees.clean': 'limpo',
  'gitWorktrees.dirty': (v) => `Alterações (${v?.count ?? 0})`,
  'gitWorktrees.statusError': 'status indisponível',
  'gitWorktrees.remove': 'Remover',
  'gitWorktrees.removeLabel': (v) => `Remover worktree ${v?.['name'] ?? ''}`,
  'gitWorktrees.removing': 'Removendo…',
  'gitWorktrees.cancel': 'Cancelar',
  'gitWorktrees.confirm':
    'Remover esta worktree? O diretório será excluído do disco; o branch será mantido.',
  'gitWorktrees.confirmStale':
    'Remover esta entrada obsoleta? O Git deixa de rastrear worktrees que não consegue mais localizar. O que restar no diretório permanece; os registros que o Git mantém sobre ela também deixam de existir.',
  'gitWorktrees.confirmDetached':
    'Remover esta worktree? O diretório será excluído do disco. Ela está em um HEAD desvinculado, então não há branch a manter.',
  'gitWorktrees.blockedDirty': (v) =>
    `Alterações ainda não incluídas em um commit seriam descartadas: ${v?.count ?? 0}.`,
  'gitWorktrees.blockedInUse': (v) =>
    `Sessões em execução sem checkout: ${v?.count ?? 0}.`,
  'gitWorktrees.blockedInUseUnknown': (v) =>
    `Não foi possível localizar as sessões em execução (${v?.count ?? 0}). As que estiverem nesta worktree perderão o checkout.`,
  'gitWorktrees.blockedUnknown':
    'A árvore de trabalho não pôde ser verificada em busca de alterações ainda não incluídas em um commit, e quaisquer alterações seriam descartadas.',
  'gitWorktrees.blockedOperation': (v) =>
    `Um ${v?.operation ?? 'Git'} inacabado seria perdido.`,
  'gitWorktrees.blockedUnmerged': (v) =>
    `Nenhum branch mantém os commits aqui; ${String(v?.head ?? '').slice(0, 7)} ficará sem referência para o Git coletar.`,
  'gitWorktrees.blockedLocked': (v) =>
    v?.reason
      ? `Esta worktree está bloqueada: ${v.reason}`
      : 'Esta worktree está bloqueada.',
  'gitWorktrees.blockedRefused': 'O Git se recusou a remover esta worktree.',
  'gitWorktrees.blockedWorkspaceHere': (v) =>
    v?.name
      ? `O espaço de trabalho ${v.name} fica nesta worktree; removê-la também removeria o espaço de trabalho. Remova o espaço de trabalho primeiro.`
      : 'Um espaço de trabalho registrado fica nesta worktree; removê-la também removeria o espaço de trabalho. Remova o espaço de trabalho primeiro.',
  'gitWorktrees.blockedSubmodules':
    'Um submódulo desta worktree mantém seu próprio repositório; remover a worktree também excluiria esse repositório.',
  'gitWorktrees.blockedSubmodulesUnknown':
    'Não foi possível verificar se um submódulo desta worktree mantém seu próprio repositório. Se mantiver, remover a worktree também o excluirá.',
  'gitWorktrees.refreshFailed':
    'Não foi possível atualizar a lista, então ela pode estar desatualizada.',
  'gitWorktrees.removeAnyway': 'Remover de qualquer forma',
  'gitWorktrees.removeFailed': 'Falha ao remover a worktree',
  'gitWorktrees.keptDirectory': (v) =>
    `O Git deixou de rastrear ${v?.['name'] ?? ''}, mas a pasta ainda está no disco.`,
  'gitWorktrees.refusedElsewhere': (v) =>
    v?.reason
      ? `Remover ${v?.['name'] ?? ''} foi recusado enquanto você estava em outro lugar: ${v.reason}`
      : `Remover ${v?.['name'] ?? ''} foi recusado enquanto você estava em outro lugar.`,
  'githubPrs.title': 'Pull requests',
  'githubPrs.subtitle': (v) => `${v?.count ?? 0} aberto`,
  'githubPrs.loading': 'Carregando pull requests…',
  'githubPrs.empty': 'Nenhum pull request aberto',
  'githubPrs.unavailable': 'Este espaço de trabalho não é um repositório git',
  'githubPrs.error': 'Falha ao carregar pull requests',
  'githubPrs.cliUnavailable':
    'O GitHub CLI (gh) não está instalado no host do daemon.\nInstale-o e execute `gh auth login`, depois tente novamente.',
  'githubPrs.reviewApproved': 'Aprovado',
  'githubPrs.reviewChanges': 'Alterações solicitadas',
  'githubPrs.reviewRequired': 'Revisão necessária',
  'githubPrs.checksPassing': 'Verificações aprovadas',
  'githubPrs.checksFailing': 'Verificações falhando',
  'githubPrs.checksPending': 'Verificações pendentes',
  'githubPrs.open': (v) => `Abrir pull request #${v?.number ?? ''} no GitHub`,
  'sessionsOverview.bindPr': 'Vincular PR',
  'sessionsOverview.bindPrPlaceholder': 'Número do PR ou URL',
  'sessionsOverview.bindPrSubmit': 'Vincular',
  'sessionsOverview.bindPrInvalid':
    'Insira um número de PR ou uma URL completa de PR.',
  'sessionsOverview.bindPrNotInList': (v) =>
    `O PR ${v?.number ?? ''} não está na lista de PRs abertos. Cole sua URL completa em vez disso.`,
  'sessionsOverview.bindPrListFailed':
    'Não foi possível carregar a lista de PRs. Cole a URL completa do PR em vez disso.',
  'sessionsOverview.bindPrFailed': 'Falha ao vincular PR',
  'sessionsOverview.bindPrUnavailable':
    'Este espaço de trabalho não é um repositório git, então números de PR não podem ser consultados. Cole a URL completa do PR em vez disso.',
  'sessionsOverview.boundPrsLabel': 'PRs vinculados',
  'sessionsOverview.unbindPrAction': (v) => `Remover PR #${v?.number ?? ''}`,
  'sessionsOverview.unbindPrFailed': 'Falha ao desvincular PR',
  'workspace.paneLabel': (v) => `Espaço de trabalho: ${v?.['name'] ?? ''}`,
  'about.auth': 'Autenticação',
  'about.baseUrl': 'URL base',
  'about.fastModel': 'Modelo Rápido',
  'about.memoryUsage': 'Uso de memória',
  'about.model': 'Modelo',
  'about.noProxy': 'sem proxy',
  'about.noSandbox': 'sem sandbox',
  'about.platform': 'Sistema Operacional',
  'about.proxy': 'Proxy',
  'about.runtime': 'Runtime',
  'about.sandbox': 'Sandbox',
  'about.sessionId': 'ID da Sessão',
  'about.title': 'Status',
  'agent.back': 'Voltar',
  'agent.builtInBadge': '(integrado)',
  'agent.action.delete': 'Excluir Agente',
  'agent.action.edit': 'Editar Agente',
  'agent.action.view': 'Visualizar Agente',
  'agent.chooseAction': (v) => `Escolher ação para ${v?.['name'] ?? ''}`,
  'agent.chooseActionTitle': 'Escolher Ação',
  'agent.colorLabel': 'Cor: ',
  'agent.colorUpdated': (v) => `Cor atualizada para ${v?.['name'] ?? ''}`,
  'agent.create': 'Criar um subagente',
  'agent.create.button': 'Criar',
  'agent.create.confirm': 'Confirmar e Salvar',
  'agent.create.desc': 'Criar um novo subagente',
  'agent.create.descPlaceholder': 'O que este agente faz?',
  'agent.create.describeAgent': 'Descrever os requisitos',
  'agent.create.description': 'Descrição',
  'agent.create.editAgain': 'Editar',
  'agent.create.enterDescription': 'Descrever',
  'agent.create.enterName': 'Nome do subagente',
  'agent.create.enterPrompt': 'Prompt do sistema',
  'agent.create.generateFailed': (v) =>
    `Falha ao gerar subagente: ${v?.error ?? 'Erro desconhecido'}`,
  'agent.create.generate': 'Gerar',
  'agent.create.generatedDescription': 'Descrição',
  'agent.create.generatedSystemPrompt': 'Prompt do sistema',
  'agent.create.generatingConfig': 'Gerando configuração do subagente...',
  'agent.create.generatingPrompt': 'Gerando...',
  'agent.create.loading': 'Criando...',
  'agent.create.location': 'Escolher localização',
  'agent.create.method': 'Escolher método de geração',
  'agent.create.method.manual': 'Criação manual',
  'agent.create.method.qwen': 'Gerar com Qwen Code',
  'agent.create.method.qwen.recommended': 'Gerar com Qwen Code (Recomendado)',
  'agent.create.method.qwen.desc':
    'O LLM gera a descrição e o prompt de sistema',
  'agent.create.name': 'Nome',
  'agent.create.namePlaceholder': 'meu-agente',
  'agent.create.nameHelp': 'Insira um nome claro e único para este subagente.',
  'agent.create.project': 'Projeto',
  'agent.create.project.cli': 'Espaço de trabalho',
  'agent.create.project.desc': 'Criar um subagente em nível de projeto',
  'agent.create.prompt': 'Prompt do sistema',
  'agent.create.promptPlaceholder': 'Você é um agente especializado que...',
  'agent.create.promptPlaceholder.cli':
    'por exemplo, Você é um revisor de código especialista...',
  'agent.create.promptHelp':
    'Escreva o prompt do sistema que define o comportamento deste subagente. Seja abrangente para obter os melhores resultados.',
  'agent.create.preview': 'Pré-visualizar',
  'agent.create.qwenHint':
    'Explique as responsabilidades, cenários de uso e restrições importantes, depois gere cada campo separadamente.',
  'agent.create.qwenPlaceholder':
    '> por exemplo, Revisor de código especialista que revisa o código com base nas melhores práticas...',
  'agent.create.regenerate': 'Regenerar rascunho',
  'agent.create.required':
    'Nome, descrição e prompt do sistema são obrigatórios.',
  'agent.create.tools': 'Ferramentas permitidas',
  'agent.create.toolsHelp':
    'Insira os nomes canônicos das ferramentas separados por vírgulas ou por linhas. Ferramentas MCP usam mcp__server__tool; deixe em branco para herdar todas as ferramentas.',
  'agent.create.disallowedTools': 'Ferramentas não permitidas',
  'agent.create.model': 'Modelo',
  'agent.create.approvalMode': 'Modo de aprovação',
  'agent.create.maxTurns': 'Número máximo de rodadas de execução',
  'agent.create.maxTurnsHelp':
    'Limita as rodadas de raciocínio do modelo para uma única tarefa. A execução para ao atingir o limite; deixe em branco para não haver limite específico do agente.',
  'agent.create.maxTurnsInvalid':
    'O número máximo de turnos de execução deve ser um inteiro positivo.',
  'agent.create.mcpServers': 'Servidores MCP',
  'agent.create.mcpServers.empty': 'Nenhum servidor MCP está disponível.',
  'agent.create.mcpServers.select': 'Selecione um servidor MCP',
  'agent.create.mcpServers.noneSelected': 'Nenhum servidor MCP selecionado.',
  'agent.create.modelGenerate': 'Gerar com modelo',
  'agent.create.modelGenerate.description':
    'Descreva o que você precisa, depois gere e revise a descrição e o prompt do sistema separadamente.',
  'agent.create.color': 'Cor',
  'agent.create.jsonObjectHelp': 'Insira um objeto JSON, ou deixe em branco.',
  'agent.create.save': 'Salvar agente',
  'agent.create.scope': 'Categoria',
  'agent.create.manualDescHelp':
    'Descreva quando e como este subagente deve ser usado.',
  'agent.create.manualDescPlaceholder':
    'p. ex., revisa código em busca de boas práticas e possíveis bugs.',
  'agent.create.tools.builtin': 'Ferramentas integradas',
  'agent.create.tools.empty': 'Nenhuma ferramenta disponível.',
  'agent.create.tools.mcp': 'Ferramentas MCP',
  'agent.create.tools.type': 'Tipo de ferramenta',
  'agent.create.tools.selectServer': 'Selecione um servidor MCP',
  'agent.create.tools.selectTool': 'Selecione uma ferramenta',
  'agent.create.tools.noneSelected': 'Nenhuma ferramenta selecionada.',
  'agent.create.tools.initializing':
    'Inicializando catálogos de ferramentas...',
  'agent.create.tools.preheatFailed':
    'Pré-aquecimento do ACP não foi concluído.',
  'agent.create.tools.loadFailed': 'Falha ao carregar ferramentas integradas.',
  'agent.create.removeSelection': (v) => `Remover ${v?.['name'] ?? ''}`,
  'agent.create.toolsSelectHelp':
    'Selecione as ferramentas que este subagente pode usar. Deixe todas desmarcadas para herdar todas as ferramentas.',
  'agent.create.toolsSelection': 'Selecionar ferramentas',
  'agent.create.tools.all': 'Todas as ferramentas',
  'agent.create.tools.allDefault': 'Todas as ferramentas (Padrão)',
  'agent.create.tools.allInfo':
    'Todas as ferramentas selecionadas, incluindo ferramentas MCP',
  'agent.create.tools.allInfoFallback':
    'Todas as ferramentas selecionadas, incluindo ferramentas MCP',
  'agent.create.tools.editLabel': '• Editar ferramentas:',
  'agent.create.tools.executionLabel': '• Ferramentas de execução:',
  'agent.create.tools.none': '(nenhum)',
  'agent.create.tools.readEdit': 'Ferramentas de leitura e edição',
  'agent.create.tools.readEditExecute':
    'Ferramentas de leitura, edição e execução',
  'agent.create.tools.readOnlyLabel': '• Ferramentas somente leitura:',
  'agent.create.tools.readOnly': 'Ferramentas somente leitura',
  'agent.create.tools.selected': 'Ferramentas selecionadas:',
  'agent.create.user': 'Usuário',
  'agent.create.user.cli': 'Global',
  'agent.create.user.desc': 'Criar um subagente de nível de usuário',
  'agent.create.useGenerated': 'Use este rascunho',
  'agent.approval.inherit': 'Padrão',
  'agent.approval.default': 'Aprovação padrão',
  'agent.approval.plan': 'Apenas planejar',
  'agent.approval.auto-edit': 'Aprovar edições automaticamente',
  'agent.approval.yolo': 'Aprovar todas as ações automaticamente',
  'agent.approval.bubble': 'Solicitar aprovação',
  'agent.approval.desc.inherit':
    'Use as regras de aprovação padrão do subagente.',
  'agent.approval.desc.bubble':
    'Encaminhe solicitações de aprovação de ferramenta para a sessão pai.',
  'agent.createFirstHint':
    "Use '/agents criar' para criar seu primeiro subagente.",
  'agent.created': (v) => `Criado ${v?.['name'] ?? ''}`,
  'agent.edit.save': 'Salvar alterações',
  'agent.updated': (v) => `Atualizado ${v?.['name'] ?? ''}`,
  'agent.turnsBadge': (v) => `${v?.count ?? 0} rodadas`,
  'agent.delete': 'Excluir',
  'agent.delete.confirm': (v) =>
    `Você tem certeza que deseja excluir "${v?.['name'] ?? ''}"?`,
  'agent.delete.loading': 'Excluindo...',
  'agent.delete.no': 'Não',
  'agent.delete.title': (v) => `Excluir ${v?.['name'] ?? ''}`,
  'agent.delete.yes': 'Sim, excluir',
  'agent.deleted': (v) => `Excluído ${v?.['name'] ?? ''}`,
  'agent.edit': 'Editar',
  'agent.edit.color': 'Editar Cor',
  'agent.edit.tools': 'Ferramentas de Edição',
  'agent.editColorTitle': (v) => `Editar Cor: ${v?.['name'] ?? ''}`,
  'agent.editTitle': (v) => `Editar ${v?.['name'] ?? ''}`,
  'agent.empty': 'Nenhum subagente encontrado.',
  'agent.noMatches': 'Nenhum subagente correspondente encontrado.',
  'agent.footer.back': 'Esc para voltar',
  'agent.footer.cliBack':
    'Enter para selecionar, ↑↓ para navegar, Esc para voltar',
  'agent.footer.cliSelect':
    'Enter para selecionar, ↑↓ para navegar, Esc para fechar',
  'agent.footer.close': 'Esc para fechar',
  'agent.footer.deleteConfirm': 'Enter para confirmar, Esc para cancelar',
  'agent.footer.enterNext': 'Pressione Enter para continuar, Esc para voltar',
  'agent.footer.generating': 'Esc para cancelar',
  'agent.footer.createLocation':
    'Pressione Enter para continuar, ↑↓ para navegar, Esc para cancelar',
  'agent.footer.createContinue':
    'Pressione Enter para continuar, ↑↓ para navegar, Esc para voltar',
  'agent.footer.final':
    'Pressione Enter para salvar, e para salvar e editar, Esc para voltar',
  'agent.footer.nav': '↑↓ navegar · Enter selecionar · Esc voltar',
  'agent.footer.navBack': '↑↓ navegar · Enter selecionar · Esc voltar',
  'agent.footer.navSelect': '↑↓ navegar · Enter selecionar · Encerrar',
  'agent.footer.viewerBack': 'Esc para voltar',
  'agent.filePathLabel': 'Caminho do arquivo: ',
  'agent.label': 'Agente',
  'agent.location': 'Localização',
  'agent.level.builtin': 'Integrado',
  'agent.level.extension': 'Extensão',
  'agent.level.project': 'Projeto',
  'agent.level.user': 'Usuário',
  'agent.level.filter': 'Filtrar por nível do agente',
  'agent.manage': 'Gerenciar',
  'agent.manage.desc': 'Gerenciar subagentes existentes',
  'agent.modelLabel': 'Modelo: ',
  'agent.overriddenBadge': '(sobreposto pelo agente de nível de projeto)',
  'agent.readonly': 'Este agente é somente leitura.',
  'agent.select': 'Selecione um agente.',
  'agent.selectAction': 'Selecione uma ação',
  'agent.descriptionLabel': 'Descrição:',
  'agent.systemPromptLabel': 'Prompt do Sistema:',
  'agent.level.label': 'Nível',
  'agent.step': (v) => `Passo ${v?.n ?? ''}`,
  'agent.tools': 'Ferramentas',
  'agent.toolsLabel': 'Ferramentas: ',
  'agent.detail.overview': 'Informações básicas',
  'agent.detail.tools': 'Ferramentas',
  'agent.detail.mcp': 'MCP',
  'agent.detail.hooks': 'Ganchos',
  'agent.detail.systemPrompt': 'Prompt do sistema',
  'agent.toolsUpdated': (v) =>
    `Ferramentas atualizadas para ${v?.['name'] ?? ''}`,
  'agent.usingCount': (v) => `Usando: ${v?.count ?? 0} agentes`,
  'agent.view': 'Visualizar',
  'agents.closed': 'Painel de agentes fechado.',
  'agents.title': 'Agentes',
  'subagent.result': 'Resultado',
  'subagent.tools': (v) => `Ferramentas (${v?.count ?? 0})`,
  'subagent.toolsCount': (v) => `${v?.count ?? 0} ferramentas`,
  'subagent.toggleStream': 'Detalhes do fluxo do agente',
  'subagent.creating': 'Criando…',
  'subagent.pending': 'pendente',
  'subagent.running': 'em execução',
  'subagent.background': 'tarefa em segundo plano',
  'subagent.completed': 'concluído',
  'subagent.failed': 'falhou',
  'subagent.cancelled': 'cancelado',
  'subagent.paused': 'suspenso',
  'subagent.detailsLoading': 'Carregando detalhes do agente…',
  'subagent.detailsLoadFailed': 'Falha ao carregar os detalhes do agente.',
  'agentType.general-purpose': 'Propósito geral',
  'agentType.explore': 'Explorar',
  'agentType.statusline-setup': 'Configuração da linha de status',
  'agentType.review-agent': 'Revisar agente',
  'agentType.test-engineer': 'Engenheiro de testes',
  'agentType.fork': 'Bifurcar',
  'timeline.parallelAgents': 'Agentes paralelos',
  'timeline.thinking': 'Raciocinando',
  'timeline.assistantUpdate': 'Atualização do assistente',
  'timeline.toolCalls': (v) => `Chamadas de ferramenta: ${v?.count ?? 0}`,
  'timeline.planUpdate': 'Atualização do plano',
  'timeline.statusUpdate': 'Atualização de status',
  'timeline.userTurn': 'Turno do usuário',
  'timeline.planDetail': 'atualização do plano',
  'timeline.parallelAgentsDetail': (v) => `Agentes paralelos: ${v?.count ?? 0}`,
  'timeline.noActivity': 'Nenhuma atividade',
  'timeline.sessionTimeline': 'Linha do tempo da sessão',
  'timeline.outline': 'Esboço da conversa',
  'timeline.turnPrefix': (v) => `Vez ${v?.index ?? 0}`,
  'timeline.chapter': 'Capítulo da conversa',
  'timeline.chapterTurns': (v) => {
    const count = v?.count ?? 0;
    return `${count} ${count === 1 ? 'vez' : 'voltas'}`;
  },
  'timeline.currentTurn': 'Volta atual',
  'timeline.kind.thought': 'pensamento',
  'timeline.kind.commentary': 'atualização do assistente',
  'timeline.kind.tool': 'chamadas de ferramenta',
  'timeline.kind.agents': 'agentes paralelos',
  'timeline.kind.plan': 'atualização do plano',
  'timeline.kind.status': 'atualização de status',
  'timeline.kind.none': 'virar',
  'common.copy': 'Copiar',
  'common.download': 'Baixar',
  'common.downloading': 'Baixando…',
  'common.downloadFailed': (v) => `Falha ao baixar: ${v?.message ?? ''}`,
  'common.open': 'Abrir',
  'common.openFailed': (v) =>
    `Não foi possível abrir o link: ${v?.message ?? ''}`,
  'excel.worksheet': 'Planilha',
  'excel.row': 'Linha',
  'excel.truncated': (v) =>
    `Pré-visualização limitada a ${v?.cells} células por planilha. Baixe o original para ver todo o conteúdo.`,
  'excel.previousWorksheets': 'Planilhas anteriores',
  'excel.nextWorksheets': 'Planilhas seguintes',
  'excel.empty': 'Esta planilha está vazia.',
  'excel.notCalculated': 'Não calculado',
  'excel.tooLarge':
    'A pré-visualização do Excel suporta arquivos de até 10 MiB. Baixe o original para abri-lo.',
  'excel.invalid':
    'Não foi possível pré-visualizar esta planilha de trabalho. Ela pode estar danificada, protegida por senha, muito complexa ou não suportada por este navegador. Você pode baixar o original.',
  'excel.timeout':
    'Esta planilha levou muito tempo para pré-visualizar. Baixe o original para abri-la.',
  'docx.tooLarge':
    'A pré-visualização de DOCX suporta arquivos de até 10 MiB. Baixe o original para abri-lo.',
  'docx.invalid':
    'Não foi possível pré-visualizar este documento DOCX. Você pode baixar o original.',
  'docx.timeout':
    'Este documento levou muito tempo para pré-visualizar. Baixe o original ou tente novamente.',
  'artifact.openLink': 'Abrir link',
  'artifact.longDocument': 'O arquivo é grande. A fonte é exibida por padrão.',
  'artifact.renderFullPreview': 'Renderizar pré-visualização completa',
  'artifact.registrationFailed': (v) =>
    `Não foi possível adicionar o artefato exportado: ${v?.message ?? ''}`,
  'artifact.previewFailed': (v) =>
    `Não foi possível carregar a prévia: ${v?.message ?? ''}`,
  'artifact.showSource': 'Mostrar código-fonte',
  'artifact.detailTitle': 'Artefato',
  'artifact.automationSnapshot': 'Instantâneo de automação',
  'artifact.field.type': 'Tipo',
  'artifact.field.storage': 'Armazenamento',
  'artifact.field.status': 'Status',
  'artifact.field.source': 'Fonte',
  'artifact.field.size': 'Tamanho',
  'artifact.field.created': 'Criado',
  'artifact.field.updated': 'Atualizado',
  'artifact.field.tool': 'Ferramenta',
  'artifact.field.toolCall': 'Chamada de ferramenta',
  'artifact.field.turn': 'Turno',
  'artifact.field.revision': 'Revisão',
  'artifact.field.content': 'Conteúdo',
  'artifact.descriptionSection': 'Descrição',
  'artifact.detailsSection': 'Detalhes',
  'artifact.locationSection': 'Localização',
  'artifact.automationId': 'ID de automação',
  'artifact.schedule': 'Agendamento',
  'artifact.timezone': 'Fuso horário',
  'artifact.nextRun': 'Próxima execução',
  'artifact.loading': 'Carregando artefato...',
  'artifact.notFound': 'Artefato não encontrado.',
  'artifact.loadingImage': 'Carregando imagem...',
  'artifact.noFileChanges': 'Nenhuma alteração de arquivo para revisar.',
  'artifact.noDiff': 'Nenhum diff disponível.',
  'artifact.diffUnavailable': (v) => `Diff indisponível: ${v?.error ?? ''}`,
  'artifact.directoryUnsupported':
    'Diretórios não podem ser abertos como artefatos.',
  'artifact.badge': 'artefato',
  'artifact.closeTab': (v) => `Fechar ${v?.title ?? ''}`,
  'artifact.closeTabTitle': 'Fechar',
  'artifact.downloadFile': (v) => `Baixar ${v?.['name'] ?? ''}`,
  'artifact.previewTitle': (v) => `Pré-visualizar ${v?.path ?? ''}`,
  'artifact.value.kind.Audio': 'Áudio',
  'artifact.value.kind.HTML': 'HTML',
  'artifact.value.kind.Markdown': 'Markdown',
  'artifact.value.kind.PDF': 'PDF',
  'artifact.value.kind.Image': 'Imagem',
  'artifact.value.kind.Video': 'Vídeo',
  'artifact.value.kind.Word': 'Word',
  'artifact.value.kind.Excel': 'Excel',
  'artifact.value.kind.PowerPoint': 'PowerPoint',
  'artifact.value.kind.CSV': 'CSV',
  'artifact.value.kind.Notebook': 'Notebook',
  'artifact.value.kind.Document': 'Documento',
  'artifact.value.kind.image': 'imagem',
  'artifact.value.kind.video': 'vídeo',
  'artifact.value.kind.audio': 'áudio',
  'artifact.value.kind.file': 'arquivo',
  'artifact.value.kind.link': 'link',
  'artifact.value.kind.other': 'outro',
  'artifact.value.kind.artifact': 'artefato',
  'artifact.value.storage.workspace': 'espaço de trabalho',
  'artifact.value.storage.external_url': 'url externa',
  'artifact.value.storage.managed': 'gerenciado',
  'artifact.value.storage.published': 'publicado',
  'artifact.value.source.tool': 'ferramenta',
  'artifact.value.source.hook': 'gancho',
  'artifact.value.source.client': 'cliente',
  'artifact.value.status.available': 'disponível',
  'artifact.value.status.missing': 'ausente',
  'artifact.value.status.changed': 'alterado',
  'diff.fileDiff': 'Diferença de arquivo',
  'common.na': 'N/A',
  'common.server': 'Servidor',
  'common.agent': 'Agente',
  'common.auto': 'automático',
  'common.runtime': 'Tempo de execução',
  'common.failedToLoad': 'Falha ao carregar',
  'common.rightPanel': 'Painel à direita',
  'spinner.label': 'Carregando',
  'auth.notSet': '(não definido)',
  'auth.apiKeyPlaceholder': 'sk-...',
  'auth.modelsPlaceholder': 'model-id-1, model-id-2',
  'model.usingModel': (v) =>
    `Usando ${v?.isRuntime ? 'espaço de trabalho ' : ''} modelo: ${v?.modelId ?? ''}`,
  'mermaid.label': 'mermaid',
  'mermaid.errorLabel': 'mermaid (erro)',
  'user.uploadedImage': (v) => `Imagem enviada pelo usuário ${v?.index ?? 1}`,
  'resume.failedToLoad': 'Falha ao carregar sessões',
  'toast.dismiss': 'Desprezar notificação',
  'toast.dismissShort': 'Desprezar',
  'insight.ready': 'Relatório de insights gerado com sucesso!',
  'request.cancelled': 'Pedido cancelado.',
  'visionBridge.model': 'modelo de visão',
  'visionBridge.skipped': (v) =>
    `Ponte de visão cancelada.${v?.egressOccurred === 1 ? ` Sua imagem e prompt/context foram enviados para ${v?.target ?? ''}.` : ''}`,
  'visionBridge.failed': (v) =>
    v?.egressOccurred === 1
      ? `Ponte de visão (${v?.modelName ?? ''}) falhou: a solicitação do modelo de visão falhou. Sua imagem e prompt/context foram enviados para ${v?.target ?? ''}. A imagem não foi interpretada.`
      : `Ponte de visão (${v?.target ?? ''}) falhou: a ponte de visão não pôde executar. A imagem não foi interpretada.`,
  'visionBridge.ok': (v) =>
    `Converteu ${v?.convertedCount ?? 0} imagem(ns)${Number(v?.omittedCount ?? 0) > 0 ? ` (${v?.omittedCount ?? 0} imagem(ns) omitida)` : ''} para texto via ${v?.target ?? ''}.${v?.egressOccurred === 1 ? ' Sua imagem e prompt/context foram enviados para esse modelo.' : ''}`,
  'approval.goal.title': 'Confirmar objetivo da sessão',
  'approval.goal.overview': 'Visão geral do objetivo',
  'approval.goal.full': 'Conteúdo completo',
  'approval.goal.outcome': 'Resultado',
  'approval.goal.doneWhen': 'Critérios de conclusão',
  'approval.goal.mustNot': 'Restrições',
  'approval.goal.budget': 'Orçamento',
  'approval.goal.onBlock': 'Quando bloqueado',
  'approval.goal.context': 'Contexto',
  'approval.goal.confirm': 'Definir meta e continuar',
  'approval.goal.reject': 'Agora não',
  'approval.goal.hint':
    'Configurar esta meta continua a execução e verifica o progresso a cada turno. Bloqueios serão relatados.',
  'approval.goal.pending': 'Enviando…',
  'approval.goal.failed':
    'Não foi possível enviar sua escolha. Tente novamente.',
  'approval.execQuestion': (v) => `Permitir execução de: '${v?.tool ?? ''}'?`,
  'approval.changeQuestion': 'Aplicar esta alteração?',
  'approval.localOnly.hint':
    'Este daemon aceita aprovações apenas na própria máquina, então uma escolha feita aqui pode ser recusada.',
  'approval.localOnly.refused':
    'Este daemon aceita aprovações apenas na própria máquina. Aprove este pedido lá; daqui você só pode recusá-lo.',
  'approval.launchAgentQuestion': 'Iniciar este agente?',
  'approval.explain': 'Explicar',
  'approval.explanation': 'Explicação do comando',
  'approval.explaining': 'Explicando…',
  'approval.explanationThinking': 'Pensando…',
  'approval.explanationFailed': 'Falha ao explicar',
  'approval.reExplain': 'Explicar novamente',
  'approval.autoMode.external_read':
    'Leituras fora do espaço de trabalho exigem aprovação manual no modo AUTO.',
  'approval.autoMode.external_write':
    'Escritas fora do espaço de trabalho exigem aprovação manual no modo AUTO.',
  'approval.autoMode.external_directory':
    'Comandos fora do espaço de trabalho exigem aprovação manual no modo AUTO.',
  'approval.autoMode.safety_check':
    'Reescrever um commit exige aprovação manual no modo AUTO.',
  'approval.autoMode.classifier_blocked_retry':
    'O modo AUTO bloqueou anteriormente esta ação exata. Revise-a manualmente.',
  'approval.autoMode.consecutive_block': (vars) =>
    `O modo AUTO atingiu o limite de negativas consecutivas nesta ação${vars?.['detail'] ?? ''}. Revise-a manualmente.`,
  'approval.autoMode.total_denial': (vars) =>
    `O modo AUTO atingiu o limite de negativas da sessão${vars?.['detail'] ?? ''}. Revise-a manualmente.`,
  'approval.autoMode.consecutive_unavailable':
    'O modo AUTO não conseguiu classificar ações consecutivas. Revise esta ação manualmente.',
  'approval.autoMode.classifier_unavailable': (vars) =>
    `O Modo AUTO não conseguiu classificar esta ação${vars?.['detail'] ?? ''}. Revise-a manualmente. Recomenda-se alternar para o Modo Padrão se você quiser continuar sem o classificador.`,
  'approval.option.allowOnce': 'Sim, permitir uma vez',
  'approval.option.approvalScopes': 'Opções de aprovação',
  'approval.option.allowOnceAndSwitchToDefault':
    'Permitir uma vez e alternar para o modo Padrão',
  'approval.option.restorePrevious': 'Sim, restaurar o modo anterior',
  'approval.option.rejectOnce': 'Recusar',
  'approval.option.allowAllEdits': 'Permitir todas as edições',
  'approval.option.allowAlwaysProject': 'Sempre permitir neste projeto',
  'approval.option.sessionWorkspace':
    'Permitir este espaço de trabalho para esta sessão',
  'approval.option.sessionDirectory':
    'Permitir este diretório para esta sessão',
  'approval.option.allowAlwaysUser': 'Sempre permitir para este usuário',
  'approval.option.allowAlwaysServer': 'Sempre permitir para este servidor',
  'approval.option.allowAlwaysTool': 'Sempre permita esta ferramenta',
  'assistant.branch': 'Nova conversa a partir daqui',
  'assistant.copyContent': 'Copiar conteúdo',
  'hooks.title': 'Estatísticas de gatilhos',
  'hooks.thisTurn': 'Esta vez · agente principal',
  'hooks.executions': 'Execuções',
  'hooks.blocked': 'Bloqueado',
  'hooks.unsuccessful': 'Falhou',
  'hooks.count': (v) => String(v?.count ?? 0),
  'hooks.duration': 'Tempo total',
  'hooks.compactSummary': (v) =>
    `${v?.executions ?? 0} em execução · ${v?.blocked ?? 0} bloqueado · ${v?.unsuccessful ?? 0} falhou · ${v?.duration ?? '—'}`,
  'hooks.partial':
    'Registros parciais. Os totais cobrem apenas execuções registradas.',
  'hooks.more': 'Mais ações de resposta',
  'hooks.loading': 'Carregando hooks…',
  'hooks.loadFailed': 'Não foi possível carregar os registros de hooks.',
  'hooks.retry': 'Tentar novamente',
  'hooks.loadMore': 'Carregue mais 50',
  'hooks.type': 'Tipo de hook',
  'hooks.started': 'Iniciado',
  'hooks.ended': 'Finalizado',
  'hooks.exitCode': 'Código de saída',
  'hooks.dispatchDuration': 'Duração do envio',
  'hooks.dispatchHelp':
    'Enviado para o segundo plano. O resultado final não foi coletado.',
  'hooks.unknownHelp':
    'O resultado do terminal não foi registrado ou a conexão foi interrompida.',
  'hooks.status.running': 'Em execução',
  'hooks.status.unknown': 'Resultado indisponível',
  'hooks.status.dispatched': 'Enviado para o segundo plano',
  'hooks.status.success': 'Concluído com sucesso',
  'hooks.status.blocked': 'Bloqueado',
  'hooks.status.error': 'Falhou',
  'hooks.status.timeout': 'Expirou o prazo',
  'hooks.status.cancelled': 'Cancelado',
  'hooks.source.system': 'Sistema',
  'hooks.source.user': 'Usuário',
  'hooks.source.project': 'Projeto',
  'hooks.source.extensions': 'Extensão',
  'hooks.source.session': 'Sessão',
  'hooks.source.unknown': 'Fonte desconhecida',
  'hooks.coverage.recorded': 'Nenhuma execução de hook registrada.',
  'hooks.coverage.unrecorded':
    'Execuções de hook não foram registradas para esta rodada.',
  'hooks.coverage.unsupported':
    'As estatísticas de ganchos não são suportadas neste ambiente de execução.',
  'hooks.coverage.partial':
    'Não há execuções disponíveis nos registros retidos.',
  'assistant.selectionCopy': 'Copiar seleção',
  'assistant.copyPlainText': 'Copiar texto simples',
  'assistant.copyMarkdown': 'Copiar Markdown',
  'assistant.copyMarkdownSource': 'Copiar fonte Markdown',
  'assistant.dissatisfied': 'Não satisfeito',
  'assistant.satisfied': 'Satisfeito',
  'agentMessage.status.failed': 'Falhou',
  'agentMessage.status.cancelled': 'Parado',
  'agentMessage.status.offline': 'Conexão interrompida',
  'agentMessage.tokens': (v) => `${v?.count ?? 0} tokens`,
  'agentMessage.steps': 'Etapas',
  'agentMessage.noAction': (v) => `${v?.['name'] ?? ''} não tinha nada a fazer`,
  'agentMessage.step.running': 'Em execução',
  'agentMessage.step.completed': 'Concluído',
  'agentMessage.step.failed': 'Falhou',
  'agentMessage.step.stopped': 'Parado',
  'at.category.extensions': 'Extensões',
  'at.category.extensions.description': 'Referenciar extensões ativas',
  'at.category.files': 'Arquivos',
  'at.category.files.description': 'Referenciar arquivos do espaço de trabalho',
  'at.category.sessions': 'Sessões',
  'at.category.sessions.description':
    'Referenciar sessões anteriores do espaço de trabalho',
  'at.files.upload': 'Enviar arquivo',
  'at.files.upload.description': 'Enviar um arquivo para esta pasta',
  'composer.upload.pending': 'Aguardando',
  'composer.upload.uploading': 'Enviando',
  'composer.upload.done': 'Enviado',
  'composer.upload.error': 'Falhou',
  'composer.upload.error.noDaemon': 'Sem conexão com o daemon',
  'composer.upload.error.tooLarge': (v) =>
    `O arquivo excede o limite de ${v?.limit ?? ''} de upload`,
  'composer.upload.error.tooManyFiles': (v) =>
    `Nenhum dos ${v?.count ?? 0} arquivos adicionais foi adicionado (limite por lote)`,
  'composer.upload.cancel': 'Cancelar upload',
  'composer.upload.dismiss': 'Desconsiderar',
  'composer.upload.renamed': 'Salvo como',
  'composer.upload.drop': 'Soltar arquivos',
  'composer.removeTag': (v) => `Remover ${v?.['name'] ?? ''}`,
  'composer.removeImage': 'Remover imagem',
  'composer.dropChoice.title': (v) =>
    Number(v?.count) === 1
      ? 'Adicionar arquivo solto'
      : `Adicionar ${v?.count ?? 0} arquivos soltos`,
  'composer.dropChoice.description':
    'Anexe os arquivos a esta mensagem para o agente ler, ou carregue-os no espaço de trabalho e insira referências @.',
  'composer.dropChoice.cancel': 'Cancelar',
  'composer.dropChoice.upload': 'Enviar para o espaço de trabalho',
  'composer.dropChoice.reference': 'Anexar à mensagem',
  'composer.dropChoice.moreFiles': (v) => `e ${v?.count ?? 0} mais arquivos`,
  'composerAdd.trigger': 'Adicionar à mensagem',
  'artifact.openWith': 'Abrir com',
  'artifact.openFolder': 'Abrir pasta contendo',
  'artifact.saveAs': 'Salvar como…',
  'artifact.videoDecodeFailed':
    'Este navegador não conseguiu reproduzir o vídeo.',
  'composerMobile.expand': 'Expandir editor',
  'composerMobile.tapOrHold': 'Digite ou segure para falar',
  'composerMobile.advancedMode': 'Alternar para modo avançado',
  'composerMobile.simpleMode': 'Alternar para modo simples',
  'composerMobile.hideKeyboard': 'Esconder teclado',
  'composerMobile.collapseComposer': 'Esconder entrada',
  'composerMobile.expandComposer': 'Mostrar entrada',
  'composerMobile.expandComposerWithDraft':
    'Mostrar entrada (rascunho não enviado)',
  'composerMobile.expandComposerRunning':
    'Mostrar entrada (resposta em andamento)',
  'composerMobile.expandComposerRunningWithDraft':
    'Mostrar entrada (resposta em andamento, rascunho não enviado)',
  'composerMobile.done': 'Pronto',
  'composerMobile.photos': 'Fotos',
  'composerMobile.camera': 'Tirar foto',
  'composerMobile.files': 'Anexar arquivos',
  'composerMobile.commands': 'Todos os comandos',
  'composerMobile.searchCommands': 'Buscar comandos',
  'composerMobile.history': 'Histórico de entrada',
  'composerMobile.acceptFollowup': 'Aceitar sugestão',
  'composerMobile.dismissFollowup': 'Rejeitar sugestão',
  'composerMobile.caretUp': 'Mover o cursor para cima',
  'composerMobile.caretDown': 'Mover o cursor para baixo',
  'composerMobile.caretRight': 'Mover o cursor para a direita',
  'composerMobile.insertSlash': 'Inserir barra',
  'composerMobile.insertAt': 'Inserir @',
  'composerMobile.stop': 'Parar',
  'composerMobile.attachments': (v) =>
    `Arquivos/imagens anexados: ${v?.count ?? 0}`,
  'composerAdd.emptyState': 'Nenhuma ação de adição está disponível aqui',
  'composerAdd.noResults': 'Nenhum resultado',
  'composerAdd.loadError': 'Falha ao carregar os resultados',
  'composerAdd.unavailable': 'Indisponível',
  'composerAdd.file.label': 'Adicionar arquivo',
  'composerAdd.file.description': 'Anexe ou carregue arquivos',
  'composerAdd.file.attachDisabled': 'Anexos de mensagem estão indisponíveis',
  'composerAdd.file.uploadDisabled':
    'O upload no espaço de trabalho não está disponível',
  'composerAdd.referenceFile.label': 'Arquivo de referência',
  'composerAdd.referenceFile.description': 'Arquivos ou pastas de referência',
  'composerAdd.referenceFile.searchPlaceholder':
    'Buscar arquivos no espaço de trabalho',
  'composerAdd.extensions.label': 'Extensões',
  'composerAdd.extensions.description': 'Extensões habilitadas para referência',
  'composerAdd.extensions.empty': 'Nenhuma extensão está habilitada',
  'composerAdd.mcp.label': 'MCP',
  'composerAdd.mcp.description': 'Referencie um servidor MCP',
  'composerAdd.mcp.empty': 'Nenhum servidor MCP está disponível',
  'managed.mcp.catalog': (v) =>
    `Instantâneo do catálogo: ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} (${v?.toolsState}); ${pluralPt(v?.resources, 'recurso', 'recursos')} (${v?.resourcesState}); ${pluralPt(v?.prompts, 'prompt', 'prompts')} (${v?.promptsState})`,
  'managed.mcp.discovery.complete': 'completar',
  'managed.mcp.discovery.partial': 'parcial',
  'managed.mcp.discovery.failed': 'falhou',
  'managed.mcp.discovery.stale': 'desatualizado',
  'composerAdd.skills.label': 'Habilidades',
  'composerAdd.skills.description': 'Use habilidades especializadas',
  'composerAdd.plan.label': 'Modo de plano',
  'composerAdd.plan.description': 'Planeje primeiro, execute depois de aprovar',
  'composerAdd.plan.busy': 'Mudando de modo',
  'composerAdd.btw.label': 'Faça uma pergunta lateral',
  'composerAdd.btw.description': 'Mantenha a tarefa principal em execução',
  'composerAdd.btw.textOnly': 'Remova os anexos primeiro',
  'local.send': 'Envie uma mensagem para outra sessão',
  'send.noAttachments': '/send aceita apenas texto; remova os anexos primeiro',
  'send.workspaceLocked':
    'Esta visualização só pode enviar e abrir sessões no seu espaço de trabalho.',
  'send.remoteSessionUnavailable': (v) =>
    `Esta subsessão executa no daemon vinculado "${v?.['name'] ?? ''}". Conecte este navegador a esse daemon para abri-lo.`,
  'send.daemonUnavailable':
    'Para usar /send --daemon, atualize o Web Shell, o SDK e o daemon de envio.',
  'send.missingMessage': 'Insira uma mensagem para /send.',
  'send.missingValue': (v) => `${v?.option ?? ''} precisa de um valor`,
  'send.duplicateOption': (v) => `${v?.option ?? ''} foi informado duas vezes`,
  'send.option.daemon': 'Link do daemon (precisa de --workspace)',
  'send.option.workspace': 'Espaço de trabalho de destino',
  'send.option.sessionId': 'Sessão para enviar (padrão: uma nova)',
  'at.category.mcpResources': 'Recursos do MCP',
  'at.category.mcpResources.description':
    'Referenciar recursos do servidor MCP',
  'at.menu': 'Menu anterior',
  'at.previousTab': 'Aba anterior',
  'at.nextTab': 'Próxima aba',
  'common.back': 'voltar',
  'common.all': 'Todos',
  'common.add': 'adicionar',
  'common.cancel': 'cancelar',
  'common.close': 'fechar',
  'common.done': 'Concluído',
  'common.fullscreen': 'Tela cheia',
  'common.exitFullscreen': 'Sair da tela cheia',
  'common.continue': 'continuar',
  'common.current': 'atual',
  'common.disabled': 'desativado',
  'common.enabled': 'habilitado',
  'common.enterSelect': 'Digite para selecionar',
  'common.invalid': 'inválido',
  'common.loading': 'Carregando...',
  'common.retry': 'Tente novamente',
  'session.recovery.interrupted_prompt':
    'A solicitação anterior foi interrompida antes que a resposta fosse concluída.',
  'session.recovery.interrupted_turn':
    'A tarefa anterior foi interrompida. Alguns resultados de ferramentas não foram salvos.',
  'session.recovery.degraded_history':
    'O histórico da conversa está incompleto. A tarefa interrompida não pode ser continuada.',
  'session.recovery.continue': 'Continuar execução',
  'session.recovery.switchRetry': 'Trocar de modelo e tentar novamente',
  'session.recovery.switchContinue': 'Trocar de modelo e continuar',
  'session.recovery.switchConfirm': (v) =>
    `Trocar para ${v?.model} apenas para esta sessão? As ações podem se repetir.`,
  'session.recovery.confirmContinue': 'Confirmar e continuar',
  'session.recovery.continuing': 'Continuando…',
  'session.recovery.failed': 'Não foi possível continuar a conversa.',
  'session.recovery.unknownCancellation':
    'Esta sessão mais antiga foi cancelada, mas o motivo não foi registrado. Confirme antes de continuar.',
  'session.recovery.confirmCancellation':
    'Esta vez pode ter sido interrompida intencionalmente. Deseja continuar?',
  'restartRecovery.title': (v) =>
    `Tarefas interrompidas por uma reinicialização: ${v?.['count'] ?? 0}`,
  'restartRecovery.review': 'Revisar',
  'restartRecovery.hide': 'Ocultar',
  'restartRecovery.continue': 'Continuar',
  'restartRecovery.continueAll': 'Continuar tudo',
  'restartRecovery.dismiss': 'Rejeitar',
  'restartRecovery.dismissAll': 'Desmarcar tudo',
  'restartRecovery.confirmToolTurn': 'Confirmar e continuar',
  'restartRecovery.toolTurnHint':
    'Esta tarefa parou durante uma chamada de ferramenta. Continuar marca a chamada incompleta como falhada antes de o modelo retomar.',
  'restartRecovery.inFlight': 'Processo interrompido',
  'restartRecovery.daemonShutdown': 'Daemon reiniciado',
  'restartRecovery.interrupted': 'Interrompido',
  'restartRecovery.workspaceRemoved': 'Espaço de trabalho removido',
  'restartRecovery.trustReconfigured':
    'Configurações de confiança do espaço de trabalho alteradas',
  'restartRecovery.circuitBroken':
    'Automação de continuação pausada após várias falhas. Revise antes de continuar ou descartar.',
  'restartRecovery.cancellationNeedsConversation':
    'Abra a conversa para confirmar este cancelamento.',
  'restartRecovery.notContinuable':
    'Esta tarefa não está mais aguardando recuperação.',
  'restartRecovery.failed': 'Não foi possível continuar',
  'restartRecovery.dismissFailed': 'Não foi possível fechar',
  'restartRecovery.batchStopped':
    'Não houve resposta do daemon. Sessões anteriores podem já estar em execução; verifique o estado delas antes de tentar novamente.',
  'restartRecovery.dismissBatchStopped':
    'Não houve resposta do daemon. Fechamentos anteriores podem já ter sido salvos; atualize antes de tentar novamente.',
  'restartRecovery.loadFailed': 'Não foi possível ler as tarefas interrompidas',
  'restartRecovery.retry': 'Tentar novamente',
  'restartRecovery.truncated':
    'Pode haver mais tarefas interrompidas além do limite de varredura. Tente varrer novamente.',
  'restartRecovery.scanFailedWorkspaces': (v) =>
    `Não foi possível varrer: ${v?.workspaces ?? ''}`,
  'session.archived': 'Esta conversa foi arquivada',
  'session.archivedDescription': 'Desarquive-a antes de abrir a conversa.',
  'session.capabilitiesFailed':
    'As capacidades do daemon não puderam ser carregadas. Tente novamente antes de abrir esta conversa.',
  'session.contextConflict':
    'Um link de conversa independente ou Live não pode incluir um alvo de espaço de trabalho.',
  'session.loadFailed': 'Falha ao carregar a conversa',
  'session.splitAddFailed':
    'Algumas sessões não puderam ser adicionadas ao Modo Dividido. Tente novamente.',
  'session.notFound': 'Conversa não encontrada',
  'session.notFoundDescription': 'Esta conversa independente não existe mais.',
  'session.resolving': 'Abrindo conversa...',
  'session.standaloneUnavailable':
    'Conversas independentes não estão disponíveis',
  'session.standaloneUpgradeRequired':
    'Atualize o daemon para abrir conversas independentes.',
  'session.stillCreating':
    'A conversa ainda está sendo criada. Tente verificar novamente.',
  'session.recoveryPending':
    'A criação pode ter sido bem-sucedida, mas o resultado não pôde ser confirmado. O envio está pausado para evitar criar uma conversa duplicada.',
  'session.recoveryChecking': 'Verificando o ID de conversa reservado...',
  'session.recoveryStillCreating':
    'A conversa ainda está sendo criada. Verifique novamente em breve.',
  'session.recoveryAbsent':
    'Nenhuma conversa existe para o ID reservado. Você pode iniciar manualmente uma conversa nova.',
  'session.recoveryUnknown':
    'O resultado da criação ainda é desconhecido. Verifique novamente antes de iniciar outra conversa.',
  'session.recoveryArchived':
    'A conversa recuperada foi arquivada. Desarquive-a antes de abrir.',
  'session.recoveryCheckFailed': 'Falha ao verificar a criação da conversa',
  'session.recoveryBlocksAction':
    'Resolva o estado pendente da conversa independente antes de continuar.',
  'session.checkStatus': 'Verificar status',
  'session.retryCreation': 'Iniciar uma conversa nova',
  'session.writerBlocked':
    'Outro processo do Qwen ou uma trava de escritor não resolvida pode estar bloqueando esta conversa. Feche-a em outros processos e tente novamente. Se ainda falhar, verifique os diagnósticos do daemon local antes da recuperação.',
  'session.directoryRecreated':
    'O transcript foi recuperado, mas os arquivos do diretório privado anterior não estavam disponíveis.',
  'session.directoryMissing':
    'A pasta de trabalho privada desta conversa está faltando. Repare-a antes de enviar outro comando.',
  'session.directoryCompromised':
    'Esta pasta de trabalho privada é insegura e não pode ser reparada automaticamente. Exporte o histórico e, em seguida, exclua a conversa.',
  'session.repair': 'Reparar pasta',
  'session.repairing': 'Reparando...',
  'session.repairFailed': 'Falha ao reparar a pasta de trabalho privada',
  'session.repairSucceeded': 'A pasta de trabalho privada foi reparada.',
  'session.unarchive': 'Desarquivar',
  'session.unarchiveFailed': 'Falha ao desarquivar esta conversa.',
  'session.workspaceActionUnavailable':
    'Esta ação está disponível apenas em conversas de projeto.',
  'session.backendActionUnavailable':
    'Esta ação não é suportada pelo backend da sessão atual.',
  'common.save': 'Salvar',
  'common.navigate': '↑↓ para navegar',
  'common.next': 'próximo',
  'common.noResults': 'Nenhum resultado',
  'common.previous': 'anterior',
  'common.expand': 'Expandir',
  'common.collapse': 'Recolher',
  'common.refresh': 'Atualizar',
  'common.search': 'Buscar',
  'common.valid': 'válido',
  'common.clients': (v) => `${v?.count ?? 0} clientes`,
  'agent.count': (v) => `${v?.count ?? 0} agentes`,
  'askUser.submit': 'Enviar',
  'askUser.submitting': 'Enviando...',
  'askUser.submitFailed': 'Falha ao enviar a resposta',
  'askUser.submitOptionUnavailable': 'A opção de enviar está indisponível',
  'askUser.ignore': 'Ignorar',
  'askUser.askDetails': 'Pedir mais detalhes',
  'askUser.askDetailsHint':
    'Abra uma tarefa lateral que explique esta pergunta antes de você responder',
  'askUser.detailsPrompt': (v) =>
    import.meta.env.MODE === 'transcript'
      ? ''
      : `${v?.questions ?? ''}

A sessão principal está esperando que eu responda às perguntas acima. Quero entender os detalhes antes de responder. Leia primeiro o código e o contexto relevantes. Baseie cada afirmação no que você verificar e marque qualquer coisa não verificada.

Escreva a explicação como um arquivo HTML autossuficiente em um único arquivo (CSS embutido, sem recursos externos). Requisito de idioma: escreva toda a página em inglês — todo título, frase do corpo, item de lista e rótulo deve estar em inglês; não misture outro idioma. Siga as regras de linguagem controlada da frase ASD-STE100: uma ideia por frase, voz ativa, frases curtas (cerca de 20 palavras no máximo), um termo por conceito, condições antes das ações, listas para três ou mais itens, sem metáforas ou exclamações. Mantenha código, comandos, caminhos e chaves de configuração exatamente como estão. Cubra o contexto de fundo de cada pergunta, o significado de cada opção, diferenças, impacto e riscos, e uma recomendação com motivos. Não responda às perguntas por mim e não altere a sessão principal. Salve o arquivo em .qwen/tmp/ (por exemplo .qwen/tmp/ask-details.html), depois responda com o caminho dele e um resumo de uma frase.`,
  'askUser.multiHint': 'múltipla escolha',
  'askUser.recommended': 'Recomendado',
  'askUser.progress': (v) => `${v?.current ?? 0}/${v?.total ?? 0} perguntas`,
  'askUser.selectAnswer': 'Selecione uma resposta',
  'askUser.typePlaceholder': 'Digite algo...',
  'chat.promptNotConfirmed': 'Prompt não confirmado',
  'chat.promptNotAdmitted': 'Prompt não aceito',
  'chat.failedToSend': 'Falha ao enviar mensagem',
  'chat.followupSuggestions': 'Você também pode perguntar',
  'chat.approvalNotAccepted': 'A aprovação não foi aceita',
  'chat.acknowledgeUnknown': 'Verifiquei a sessão',
  'chat.stopNotConfirmed': 'Parar: pedido não confirmado',
  'askUser.shortcuts.previous': '← anterior',
  'askUser.shortcuts.optionsSingle': '↑↓ selecionar · Enter enviar',
  'askUser.shortcuts.optionsNext': '↑↓ selecionar · Enter próximo',
  'askUser.shortcuts.optionsFinal': '↑↓ selecionar · Enter enviar',
  'askUser.shortcuts.multiSingle':
    '↑↓ mover · Espaço selecionar/des selecionar · Enter selecionar e próximo',
  'askUser.shortcuts.multiNext':
    '↑↓ mover · Espaço selecionar/des selecionar · Enter selecionar e próximo',
  'askUser.shortcuts.multiFinal':
    '↑↓ mover · Space selecionar/des selecionar · Enter selecionar e enviar',
  'askUser.shortcuts.customTrigger': '↑↓ selecionar · Enter editar',
  'askUser.shortcuts.customTriggerMulti': '↑↓ mover · Enter editar',
  'askUser.shortcuts.inputEmpty':
    'Digite uma resposta · Esc para parar de editar',
  'askUser.shortcuts.inputSingle': 'Enviar · Esc para parar de editar',
  'askUser.shortcuts.inputNext': 'Próximo · Esc para parar de editar',
  'askUser.shortcuts.inputFinal': 'Enviar · Esc para parar de editar',
  'copy.failedFallback': 'Falha ao copiar para a área de transferência',
  'copy.inlineLatexMissing':
    'Nenhuma expressão LaTeX inline correspondente encontrada na última saída da IA.',
  'copy.latexMissing':
    'Nenhum bloco LaTeX correspondente encontrado na última saída da IA.',
  'copy.noOutput': 'Nenhuma saída no histórico',
  'copy.noText': 'A última saída da IA não contém texto para copiar.',
  'copy.codeMissing':
    'Nenhum bloco de código correspondente encontrado na última saída da IA.',
  'copy.outputCopied': 'Última saída copiada para a área de transferência',
  'copy.toClipboard': (v) =>
    `${v?.label ?? 'Seleção'} copiado para a área de transferência`,
  'code.copy': 'Copiar',
  'code.copied': 'Copiado!',
  'echartsChart.noData': 'Sem dados',
  'echartsChart.tableNotice': (v) => {
    const omittedRows = Number(v?.omittedRows ?? 0);
    const omittedColumns = Number(v?.omittedColumns ?? 0);
    if (omittedRows > 0 && omittedColumns > 0) {
      return `Exibindo ${v?.visibleRows ?? 0} de ${v?.totalRows ?? 0} linhas e ${v?.visibleColumns ?? 0} de ${v?.totalColumns ?? 0} colunas`;
    }
    if (omittedColumns > 0) {
      return `Exibindo ${v?.visibleColumns ?? 0} de ${v?.totalColumns ?? 0} colunas`;
    }
    return `Exibindo ${v?.visibleRows ?? 0} de ${v?.totalRows ?? 0} linhas`;
  },
  'echartsChart.rendering': 'Renderizando gráfico',
  'echartsChart.renderFailed': 'Falha ao renderizar o gráfico',
  'echartsChart.viewMode': 'Modo de visualização',
  'echartsChart.showChart': 'Exibir gráfico',
  'echartsChart.showData': 'Exibir dados',
  'echartsChart.chart': 'Gráfico',
  'echartsChart.data': 'Dados',
  'echartsChart.nodes': 'Nós',
  'echartsChart.links': 'Links',
  'echartsChart.name': 'Nome',
  'echartsChart.category': 'Categoria',
  'echartsChart.id': 'ID',
  'echartsChart.source': 'Fonte',
  'echartsChart.target': 'Destino',
  'echartsChart.value': 'Valor',
  'echartsChart.depth': 'Profundidade',
  'echartsChart.path': 'Caminho',
  'echartsChart.idPath': 'Caminho do ID',
  'echartsChart.subtreeTotal': 'Subtotal da árvore (derivado)',
  'markdownTable.blank': '(em branco)',
  'markdownTable.column': (v) => `Coluna ${v?.index ?? ''}`,
  'markdownTable.rows': (v) => {
    const count = Number(v?.count ?? 0);
    return `Linhas: ${count}`;
  },
  'markdownTable.rowsFiltered': (v) =>
    `${v?.visible ?? 0}/${v?.total ?? 0} linhas`,
  'markdownTable.hint':
    'Clique nos cabeçalhos para ordenar, abra os filtros em ▾.',
  'markdownTable.filtersActive': (v) => {
    const count = Number(v?.count ?? 0);
    return `Filtros ativos: ${count}`;
  },
  'markdownTable.selection.selected': 'Selecionado',
  'markdownTable.selection.nonEmpty': 'Não vazio',
  'markdownTable.selection.numeric': 'Numérico',
  'markdownTable.selection.statistics': 'Estatísticas da seleção numérica',
  'markdownTable.selection.sum': 'Soma',
  'markdownTable.selection.average': 'Média',
  'markdownTable.selection.min': 'Mínimo',
  'markdownTable.selection.max': 'Máximo',
  'markdownTable.copyTsv': 'Copiar texto',
  'markdownTable.copyTsvHint':
    'Copiar texto para colar em aplicativos de planilha',
  'markdownTable.copyVisible': 'Copiar',
  'markdownTable.copyMarkdown': 'Copiar Markdown',
  'markdownTable.customColumns': 'Colunas personalizadas',
  'markdownTable.customColumns.tableSection': 'Colunas exibidas na tabela',
  'markdownTable.customColumns.detailSection':
    'Campos exibidos em linhas expandidas',
  'markdownTable.customColumns.toggleAllTable':
    'Desativar todas as colunas da tabela',
  'markdownTable.customColumns.toggleAllDetails':
    'Desativar todos os campos de linhas expandidas',
  'markdownTable.customColumns.reset': 'Redefinir',
  'markdownTable.customColumns.noDetails':
    'Nenhum campo de linha expandida selecionado.',
  'markdownTable.freezeFirstColumn': 'Congelar primeira coluna',
  'markdownTable.unfreezeFirstColumn': 'Descongelar primeira coluna',
  'markdownTable.densityLabel': 'Densidade da tabela',
  'markdownTable.densityCurrent': (v) =>
    `Densidade atual: ${v?.density ?? ''}`.trim(),
  'markdownTable.density': (v) => `Densidade: ${v?.density ?? ''}`,
  'markdownTable.density.standard': 'Padrão',
  'markdownTable.density.compact': 'Compacto',
  'markdownTable.density.comfortable': 'Confortável',
  'markdownTable.expandLongText': 'Expandir texto',
  'markdownTable.collapseLongText': 'Colapsar texto',
  'markdownTable.emptyValue': '(em branco)',
  'markdownTable.hideColumn': 'Esconder coluna',
  'markdownTable.showHiddenColumns': (v) => {
    const count = Number(v?.count ?? 0);
    return `Mostrar colunas ocultas (${count})`;
  },
  'markdownTable.moveColumn': (v) => `Mover ${v?.column ?? ''}`,
  'markdownTable.resizeColumn': (v) => `Redimensionar ${v?.column ?? ''}`,
  'markdownTable.rowDetails': 'Detalhes',
  'markdownTable.rowDetailsAria': (v) =>
    `Ver detalhes da linha ${v?.index ?? ''}`,
  'markdownTable.closeRowDetailsAria': (v) =>
    `Ocultar detalhes da linha ${v?.index ?? ''}`,
  'markdownTable.detailsHeader': 'Detalhes da linha',
  'markdownTable.cellDialogTitle': 'Valor atual do campo',
  'markdownTable.readability.cellDialogTitle': (v) =>
    v?.column ? `Valor atual do campo · ${v.column}` : 'Valor atual do campo',
  'markdownTable.copyCell': 'Copiar',
  'markdownTable.close': 'Fechar',
  'markdownTable.actions': 'Ações',
  'markdownTable.sortByColumn': (v) => `Ordenar por ${v?.column ?? ''}`,
  'markdownTable.sortByColumnAsc': (v) =>
    `Ordenar por ${v?.column ?? ''}, crescente`,
  'markdownTable.sortByColumnDesc': (v) =>
    `Ordenar por ${v?.column ?? ''}, do maior para o menor`,
  'markdownTable.filterColumn': (v) => `Filtrar ${v?.column ?? ''}`,
  'markdownTable.empty': 'Esta tabela não possui dados.',
  'markdownTable.emptyFiltered': 'Nenhuma linha corresponde aos filtros.',
  'markdownTable.sort.asc': 'Ordenar do menor para o maior',
  'markdownTable.sort.desc': 'Ordenar do maior para o menor',
  'markdownTable.sort.clear': 'Limpar ordenação',
  'markdownTable.filter.searchPlaceholder': 'Filtrar valores de busca',
  'markdownTable.filter.searchAria': (v) => `Buscar ${v?.column ?? ''}`,
  'markdownTable.filter.selectVisible': 'Selecionar resultados atuais',
  'markdownTable.filter.optionLimit': (v) =>
    `Mostrando os primeiros ${v?.count ?? 0} itens. Busque para restringir os resultados.`,
  'markdownTable.filter.noOptions': 'Nenhum resultado',
  'markdownTable.filter.custom': 'Filtro personalizado',
  'markdownTable.filter.numberAria': (v) =>
    `Filtro numérico para ${v?.column ?? ''}`,
  'markdownTable.filter.textAria': (v) =>
    `Filtro de texto para ${v?.column ?? ''}`,
  'markdownTable.filter.numberPlaceholder': 'Valor',
  'markdownTable.filter.toPlaceholder': 'Para',
  'markdownTable.filter.textPlaceholder': 'Insira a condição de filtro',
  'markdownTable.filter.reset': 'Redefinir',
  'markdownTable.filter.cancel': 'Cancelar',
  'markdownTable.filter.confirm': 'Confirmar',
  'markdownTable.filter.text.contains': 'Contém',
  'markdownTable.filter.text.equals': 'É igual a',
  'markdownTable.filter.text.notEquals': 'Não é igual a',
  'markdownTable.filter.text.startsWith': 'Começa com',
  'markdownTable.filter.text.endsWith': 'Termina com',
  'markdownTable.filter.number.gt': 'Maior que',
  'markdownTable.filter.number.gte': 'Maior ou igual a',
  'markdownTable.filter.number.lt': 'Menor que',
  'markdownTable.filter.number.lte': 'Menor ou igual a',
  'markdownTable.filter.number.between': 'Entre',
  'mermaid.rendering': 'Renderizando diagrama...',
  'mermaid.viewCode': '</>',
  'mermaid.viewDiagram': '⊞',
  'mermaid.zoomIn': '+',
  'mermaid.zoomOut': '−',
  'mermaid.zoomReset': '↺',
  'contextUsage.active': 'ativo',
  'contextUsage.autocompactBuffer': 'Tampão de autocontração',
  'contextUsage.bodyLoaded': 'corpo carregado',
  'contextUsage.builtinTools': 'Ferramentas integradas',
  'contextUsage.contextWindow': 'Janela de contexto',
  'contextUsage.detailHint':
    'Veja os detalhes do /context para uma divisão por item.',
  'contextUsage.estimatedOverhead': 'Sobrecarga base estimada',
  'contextUsage.estimatedUsage': 'Uso estimado, incluindo a conversa',
  'contextUsage.usageEstimatedWithConversation':
    'Ainda não há uso do provedor. As estimativas abaixo incluem a conversa.',
  'contextUsage.estimatedUntilProviderUsage':
    'O uso de tokens é estimado até que o uso do provedor seja recebido.',
  'contextUsage.free': 'Gratuito',
  'contextUsage.instructionFiles': 'Arquivos de instrução',
  'contextUsage.autoMemory': 'Memória automática',
  'contextUsage.memoryFiles': 'Arquivos de memória',
  'contextUsage.messages': 'Mensagens',
  'contextUsage.startupContext': 'Contexto de inicialização',
  'contextUsage.unattributed': 'Não atribuído',
  'contextUsage.cachedPrefix': 'Prefixo em cache',
  'contextUsage.mcpTools': 'Ferramentas MCP',
  'contextUsage.model': 'Model',
  'contextUsage.noSession':
    'Ainda não há sessão ativa. Envie sua primeira mensagem antes de visualizar o uso de contexto.',
  'contextUsage.usageUnavailable':
    'O uso de contexto atual não está disponível. As estimativas abaixo cobrem apenas a sobrecarga básica, excluindo mensagens de conversa.',
  'contextUsage.overLimit':
    'O contexto ultrapassou o limite! Use /compress ou /clear para reduzir.',
  'contextUsage.skills': 'Habilidades',
  'contextUsage.systemPrompt': 'Prompt do sistema',
  'contextUsage.title': 'Uso de Contexto',
  'contextUsage.sampledAt': (v) => `Lido em ${v?.time}`,
  'contextUsage.samples': (v) => `Últimas ${v?.count} leituras`,
  'contextUsage.beforeCompression': 'Até a compressão automática',
  'contextUsage.composition': 'Distribuição estimada',
  'contextUsage.ofUsed': '% dos tokens usados',
  'contextUsage.tokens': 'tokens',
  'contextUsage.used': 'Usado',
  'contextUsage.viewDetails': 'Ver detalhes',
  'daemon.title': 'Status do daemon',
  'daemon.connection.title': 'Conexões',
  'daemon.connection.target': 'Alvo atual',
  'daemon.connection.state': 'Estado da conexão',
  'daemon.connection.address': 'Endereço do daemon',
  'daemon.connection.token': 'Token de bearer (opcional)',
  'daemon.connection.connect': 'Conectar',
  'daemon.connection.add': 'Adicionar conexão',
  'daemon.connection.saved': 'Computadores conectados',
  'daemon.connection.forget': (v) => `Esqueça ${v?.address}`,
  'workspaceHost.local': 'Local',
  'workspaceHost.remote': 'Remoto',
  'workspaceHost.openHost': (v) => `Abrir ${v?.host ?? ''}`,
  'workspaceHost.statusOffline': 'desconectado',
  'workspaceHost.statusUnauthorized': 'não autorizado',
  'workspaceHost.focused': 'conectado',
  'workspaceHost.focusedHint':
    'Esta página está conectada a este daemon — o chat roda contra ele.',
  'workspaceHost.offlineHint':
    'Este host não pôde ser alcançado; exibindo seus últimos projetos conhecidos.',
  'workspaceHost.unauthorizedHint':
    'A credencial salva foi rejeitada. Abra este host para fazer login novamente.',
  'daemon.connection.invalid': 'Informe uma origem HTTP ou HTTPS válida.',
  'daemon.connection.notReady':
    'O daemon não aceitou a conexão; a credencial armazenada permaneceu inalterada.',
  'daemon.connection.authFailed':
    'O daemon rejeitou esse token; a credencial armazenada permaneceu inalterada.',
  'daemon.connection.unreachable':
    'O navegador não conseguiu alcançar o daemon. Um problema de rede, certificado ou origem cruzada pode ser o responsável. Verifique a configuração da conexão remota abaixo; seu token salvo não foi alterado.',
  'daemon.connection.policyBlocked':
    'O servidor ou proxy recusou a solicitação (HTTP 403). Verifique as regras de acesso, a política de Host e as origens de página permitidas.',
  'daemon.connection.mixedContent':
    'Esta página HTTPS não consegue se conectar a um daemon HTTP remoto. Use um endereço HTTPS para o serviço remoto.',
  'daemon.connection.copyOrigin': 'Copiar origem da página',
  'daemon.connection.copyOriginCopied': 'Copiado',
  'daemon.connection.copyOriginFailed': 'Falha ao copiar. Copie manualmente.',
  'daemon.connection.setup': 'Configuração de conexão remota',
  'daemon.connection.pageOrigin': 'Origem desta página',
  'daemon.connection.setupCommand':
    'No servidor, abra Configurações → Conexões e ative Permitir conexões remotas. Em seguida, insira o endereço e o token de bearer exibidos aqui.',
  'daemon.connection.setupHttps':
    'Um endereço HTTPS exige um certificado TLS confiável ou um proxy HTTPS. Use HTTPS em redes não confiáveis.',
  'daemon.connection.setupOrigins':
    'Para uma página HTTPS ou um nome de host de página personalizado, adicione a origem da página exibida acima nas configurações avançadas de conexão remota do servidor.',
  'daemon.connection.existingService':
    'A alteração entra em vigor sem reiniciar o servidor. Listeners ou proxies configurados separadamente continuam sendo gerenciados de forma independente.',
  'daemon.connection.reloadUnavailable':
    'O armazenamento do navegador está indisponível, portanto o novo token não pôde ser aplicado a esta conexão.',
  'daemon.connection.switchUnavailable':
    'O armazenamento do navegador está indisponível, portanto o token não pôde ser transferido para esse daemon.',
  'daemon.connection.status.idle': 'Inativo',
  'daemon.connection.status.connecting': 'Conectando',
  'daemon.connection.status.adding': 'Adicionando',
  'daemon.connection.status.connected': 'Conectado',
  'daemon.connection.status.error': 'Erro',
  'daemon.details.loading': 'Carregando diagnósticos...',
  'daemon.details.failed': 'Falha ao carregar os diagnósticos.',
  'daemon.refresh': 'Atualizar',
  'daemon.loading': 'Carregando status do daemon...',
  'daemon.loadFailed': 'Falha ao carregar o status do daemon.',
  'daemon.updatedAt': (v) => `Atualizado ${v?.time ?? ''}`,
  'daemon.none': 'nenhum',
  'daemon.level.ok': 'OK',
  'daemon.level.warning': 'Aviso',
  'daemon.level.error': 'Erro',
  'daemon.level.unavailable': 'Indisponível',
  'daemon.issues.title': 'Problemas',
  'daemon.overview.title': 'Daemon',
  'daemon.overview.version': 'Versão',
  'daemon.overview.pid': 'PID',
  'daemon.overview.mode': 'Modo',
  'daemon.overview.uptime': 'Tempo de atividade',
  'daemon.overview.workspace': 'Espaço de trabalho',
  'daemon.runtime.title': 'Tempo de execução',
  'daemon.runtime.activeSessions': 'Sessões ativas',
  'daemon.runtime.activePrompts': 'Prompts ativos',
  'daemon.runtime.idle': 'Inativo há',
  'daemon.runtime.noActivity': 'sem atividade ainda',
  'daemon.runtime.pendingPermissions': 'Permissões pendentes',
  'daemon.runtime.permissionPolicy': 'Política de permissões',
  'daemon.runtime.channel': 'Canal ACP',
  'daemon.runtime.channelLive': 'Ativo',
  'daemon.runtime.channelDown': 'Fora do ar',
  'daemon.runtime.startingUp': 'O ambiente está iniciando...',
  'daemon.runtime.startFailed': 'Falha ao iniciar o ambiente',
  'daemon.runtime.channelWorker': 'Trabalhador de canal',
  'daemon.runtime.channelWorkerRestarts': 'Reinícios do trabalhador',
  'daemon.runtime.memory': 'Memória (RSS / heap)',
  'daemon.transport.title': 'Transporte',
  'daemon.transport.restSse': 'Fluxos SSE REST',
  'daemon.transport.sseAdmission': 'Admissão SSE (usado / limite)',
  'daemon.transport.acpDisabled': 'Transporte ACP desativado',
  'daemon.transport.acpConnections': 'Conexões ACP',
  'daemon.transport.acpStreams': 'Fluxos ACP (sessão/SSE/WS)',
  'daemon.transport.pendingRequests': 'Solicitações pendentes do cliente',
  'daemon.transport.rateLimitRejected': 'Limite de requisições rejeitado',
  'daemon.security.title': 'Segurança',
  'daemon.security.token': 'Token de credencial',
  'daemon.security.requireAuth': 'Exigir autenticação',
  'daemon.security.loopback': 'Vincular loopback',
  'daemon.security.allowOrigin': 'Origens permitidas',
  'daemon.security.shell': 'Comandos de shell da sessão',
  'daemon.security.configured': 'configurado',
  'daemon.security.notConfigured': 'Não configurado',
  'daemon.limits.title': 'Limites',
  'daemon.limits.unlimited': 'Ilimitado',
  'daemon.limits.maxSessions': 'Número máximo de sessões',
  'daemon.limits.maxPendingPrompts':
    'Número máximo de prompts pendentes por sessão',
  'daemon.limits.maxConnections': 'Número máximo de conexões do ouvinte',
  'daemon.limits.eventRing': 'Tamanho do buffer de eventos',
  'daemon.limits.promptDeadline': 'Prazo do prompt',
  'daemon.limits.sessionIdle': 'Tempo de inatividade da sessão',
  'daemon.capabilities.title': 'Capacidades',
  'daemon.capabilities.titleCount': (v) => `Capacidades (${v?.count ?? 0})`,
  'daemon.full.sessions.title': 'Sessões',
  'daemon.full.sessions.empty': 'Nenhuma sessão ativa',
  'daemon.full.session.pendingPrompts': (v) =>
    `${v?.count ?? 0} solicitações pendentes`,
  'daemon.full.session.pendingPermissions': (v) =>
    `${v?.count ?? 0} permissões pendentes`,
  'daemon.full.session.prompting': 'solicitando',
  'daemon.full.workspace.title': 'Diagnóstico do espaço de trabalho',
  'daemon.full.workspace.empty':
    'Nenhum diagnóstico do espaço de trabalho foi reportado',
  'daemon.full.auth.title': 'Autenticação',
  'daemon.full.auth.providers': 'Provedores de fluxo de dispositivo',
  'daemon.full.auth.pending': 'Fluxos de dispositivo pendentes',
  'daemon.full.acp.title': 'Conexões ACP',
  'daemon.tab.overview': 'Visão geral',
  'daemon.tab.usage': 'Uso',
  'daemon.tab.metrics': 'Métricas',
  'daemon.tab.diagnostics': 'Diagnóstico',
  'daemon.charts.title': 'Métricas',
  'daemon.charts.empty':
    'Coletando métricas… os gráficos aparecem após a primeira amostra.',
  'daemon.charts.concurrency': 'Concorrência',
  'daemon.charts.activePrompts': 'Tarefas ativas',
  'daemon.charts.activeSessions': 'Sessões',
  'daemon.charts.requests': 'Solicitações',
  'daemon.charts.reqTotal': 'Total',
  'daemon.charts.reqErrors': 'Erros',
  'daemon.charts.apiLatency': 'Latência da API',
  'daemon.charts.promptLatency': 'Latência do prompt',
  'daemon.charts.queueWait': 'Espera na fila',
  'daemon.charts.promptDuration': 'Duração',
  'daemon.charts.eventLoop': 'Atraso do loop de eventos',
  'daemon.charts.eventLoopLag': 'Atraso p99',
  'daemon.charts.queuedPrompts': 'Fila',
  'daemon.charts.reqRejected': 'Rejeitado',
  'daemon.charts.llmLatency': 'Latência da API do LLM',
  'daemon.charts.apiHealth': 'Saúde da API do modelo',
  'daemon.charts.apiErrors': 'Erros da API',
  'daemon.charts.apiRetries': 'Retentativas',
  'daemon.charts.cpu': 'CPU',
  'daemon.charts.pipe': 'Pipe IPC',
  'daemon.charts.pipeIn': 'Entrar',
  'daemon.charts.pipeOut': 'Sair',
  'daemon.charts.connections': 'Conexões',
  'daemon.charts.cpuDaemon': 'Daemon',
  'daemon.charts.cpuChild': 'Filho',
  'daemon.charts.rssDaemon': 'Daemon RSS',
  'daemon.charts.rssChild': 'Filho RSS',
  'daemon.charts.memory': 'Memória',
  'daemon.charts.heap': 'Pilha',
  'daemon.charts.tokens': 'Consumo de tokens',
  'daemon.charts.tokensIn': 'Entrada',
  'daemon.charts.tokensOut': 'Saída',
  'daemon.charts.peak': 'pico',
  'daemon.charts.syncBarLabel': 'Linha do tempo sincronizada',
  'daemon.charts.syncLive': 'Ao vivo',
  'daemon.charts.syncComparing': 'Comparando',
  'daemon.charts.syncPinned': 'Fixado',
  'daemon.charts.syncHint':
    'Passar o mouse ou tocar em qualquer gráfico para alinhar as linhas de tempo',
  'daemon.charts.syncClear': 'Limpar',
  'daemon.charts.concurrency.help':
    'Carga em tempo real em cada amostra: prompts em execução, prompts na fila (aceitos, mas ainda não despachados) e sessões ativas. Quando a fila ultrapassa as sessões ativas, há contrapressão.',
  'daemon.charts.requests.help':
    'Tráfego HTTP entre cliente e daemon por janela — NÃO chamadas ao modelo. Total de solicitações, as que retornaram 4xx/5xx e as que o limitador de taxa rejeitou.',
  'daemon.charts.apiLatency.help':
    "Duração da solicitação HTTP entre cliente e daemon (p50/p95) — quão rápido o daemon responde, não o modelo. Compare com a latência da API do LLM para separar 'nós somos lentos' de 'o modelo é lento'.",
  'daemon.charts.llmLatency.help':
    'Tempo de ida e volta da API do modelo por rodada (daemon→modelo→daemon), p50/p95. Latência do lado do modelo, distinta da latência HTTP da API acima.',
  'daemon.charts.apiHealth.help':
    'Falhas do LLM no provedor. Cada tentativa com falha conta como 1 erro; cada repetição automática conta como 1 nova tentativa. Erros 429/5xx transitórios costumam ser resolvidos nas repetições (erros ≈ novas tentativas). Se o número de erros subir acima do de novas tentativas, as chamadas estão falhando de vez.',
  'daemon.charts.promptLatency.help':
    'Por prompt (tarefa): p95 do tempo de espera na fila por sessão antes do envio e p95 do tempo total de execução. O aumento da espera na fila indica sobrecarga.',
  'daemon.charts.eventLoop.help':
    'Atraso no loop de eventos do daemon p99 por janela — o sinal de saturação de CPU / bloqueio. Atraso alto significa que o daemon está sobrecarregado e tudo fica mais lento.',
  'daemon.charts.cpu.help':
    'Utilização de CPU (% de todos os núcleos) em cada amostra: o daemon e o filho ACP (onde roda o trabalho de LLM/ferramenta). Filho em 0% significa que nenhum filho está em execução.',
  'daemon.charts.memory.help':
    'Memória residente em cada amostra: RSS do daemon, heap V8 do daemon e RSS do filho ACP. Crescimento constante ao longo do tempo sugere vazamento.',
  'daemon.charts.pipe.help':
    'Bytes no pipe stdio para o/para o filho ACP por janela. Volume alto sustentado indica troca frequente de mensagens entre daemon e filho.',
  'daemon.charts.connections.help':
    'Conexões de transporte de clientes ativas em cada amostra: fluxos REST/SSE, fluxos WebSocket ACP e conexões ACP.',
  'daemon.charts.tokens.help':
    'Tokens de entrada (prompt) e de saída (resposta) atribuídos às rodadas do modelo por janela — o consumo do modelo ao longo do tempo.',
  'daemon.usage.today': 'Hoje',
  'daemon.usage.period7d': '7D',
  'daemon.usage.period30d': '30D',
  'daemon.usage.rangeWeek': 'Últimos 7 dias',
  'daemon.usage.rangeMonth': 'Últimos 30 dias',
  'daemon.usage.rangeGroup': 'Período de resumo',
  'daemon.usage.tokensConsumed': 'tokens consumidos',
  'daemon.usage.sessions': 'Sessões',
  'daemon.usage.requests': 'Solicitações',
  'daemon.usage.tools': 'Ferramentas',
  'daemon.usage.changes': 'Alterações',
  'daemon.usage.breakdownTitle': 'Detalhamento de tokens',
  'daemon.usage.inputTokens': 'Tokens de entrada',
  'daemon.usage.inputHint': 'solicitação + leitura do cache',
  'daemon.usage.outputTokens': 'Tokens de saída',
  'daemon.usage.outputHint': 'resposta + raciocínio',
  'daemon.usage.cacheRead': 'Leitura do cache',
  'daemon.usage.cacheHint': 'Parcela de leituras atendidas pelo cache',
  'daemon.usage.heatmapTitle': 'Termômetro de Tokens',
  'daemon.usage.heatmapSub': (v) =>
    `últimos ${v?.months ?? 12} meses · tokens agregados diariamente`,
  'daemon.usage.low': 'Baixo',
  'daemon.usage.high': 'Alto',
  'daemon.usage.dowMon': 'Seg',
  'daemon.usage.dowWed': 'Qui',
  'daemon.usage.dowFri': 'Sex',
  'daemon.usage.empty': 'Nenhum uso de tokens registrado ainda.',
  'daemon.usage.loading': 'Carregando uso…',
  'daemon.usage.failed': 'Falha ao carregar uso',
  'daemon.usage.cellTokens': (v) =>
    `${v?.date ?? ''} · Tokens: ${v?.tokens ?? '0'} · Cache: ${v?.cache == null ? '—' : `${v.cache}%`}`,
  'daemon.usage.rangeWordToday': 'Hoje',
  'daemon.usage.rangeWordWeek': '7 dias',
  'daemon.usage.rangeWordMonth': '30 dias',
  'daemon.usage.modelShareTitle': 'compartilhar modelo',
  'daemon.usage.modelShareSub':
    'token compartilhado · verde-claro indica leitura de cache',
  'daemon.usage.modelMeta': (v) =>
    `${v?.tokens ?? '0'} tokens · cache ${v?.cache ?? 0}%`,
  'daemon.usage.skillTitle': 'chamadas de habilidade',
  'daemon.usage.skillSub': 'nome da habilidade / quantidade',
  'daemon.usage.skillName': 'Nome da habilidade',
  'daemon.usage.skillCount': 'Contagem',
  'daemon.usage.dailyTokensTitle': 'tokens',
  'daemon.usage.dailyTokensSub': 'total diário de tokens',
  'daemon.usage.dailySessionsTitle': 'sessões',
  'daemon.usage.dailySessionsSub': 'sessões ativas por dia',
  'delete.cannotCurrent':
    'Não é possível excluir a sessão atual enquanto ela estiver em execução.',
  'delete.action': 'Excluir',
  'delete.deleted': 'Sessão excluída.',
  'delete.deletedCount': (v) => `Sessões excluídas: ${v?.count ?? 0}.`,
  'delete.deleting': 'Excluindo…',
  'delete.failed': (v) =>
    `Falha ao excluir sessão.${v?.reason ? ` ${v.reason}` : ''}`,
  'delete.footer':
    '↑↓ navegar · Espaço selecionar · Enter excluir · Esc cancelar',
  'delete.noMatch': (v) =>
    `Nenhuma sessão correspondente a "${v?.query ?? ''}"`,
  'delete.none': 'Nenhuma sessão para excluir',
  'delete.allFailed': (v) =>
    `Falha na exclusão de sessões (${v?.count ?? 0}): ${v?.reason ?? 'erro desconhecido'}`,
  'delete.nonRemoved': 'Nenhuma sessão foi excluída.',
  'delete.notFound': 'Sessão não encontrada — pode já ter sido excluída.',
  'delete.partialFail': (v) =>
    `${v?.removed ?? 0} excluído, ${v?.failed ?? 0} falhou: ${v?.detail ?? 'erro desconhecido'}`,
  'delete.matches': (v) => `${v?.count ?? 0} correspondente`,
  'delete.pressSearch':
    'Pressione / para buscar; Espaço para selecionar; Enter para excluir',
  'delete.selected': (v) => `${v?.count ?? 0} selecionado`,
  'delete.title': 'Excluir Sessão',
  'time.justNow': 'agora',
  'time.minutesAgo': (v) => `${v?.count ?? 0} min atrás`,
  'time.hoursAgo': (v) => `${v?.count ?? 0}h atrás`,
  'time.daysAgo': (v) => `${v?.count ?? 0}d atrás`,
  'dialog.close': 'Fechar',
  'breadcrumb.label': 'Breadcrumbs',
  'breadcrumb.more': 'Mais',
  'dialog.footer.close': 'Esc para fechar',
  'dialog.footer.confirmCancel': 'Digite para confirmar · Esc para cancelar',
  'release.cannotCurrent': 'Não é possível liberar a sessão atual ativa.',
  'release.action': 'Liberar',
  'release.released': 'Sessão liberada com sucesso.',
  'release.failed': (v) =>
    `Falha ao liberar a sessão.${v?.reason ? ` ${v.reason}` : ''}`,
  'release.footer': '↑↓ para navegar · Digite para liberar · Esc para cancelar',
  'release.inactive': 'Somente sessões ao vivo ativas podem ser liberadas.',
  'release.inactiveBadge': 'inativo',
  'release.noMatch': (v) =>
    `Nenhuma sessão correspondente a "${v?.query ?? ''}"`,
  'release.matches': (v) => `"${v?.count ?? 0}" corresponde`,
  'release.none': 'Nenhuma sessão ao vivo disponível para liberar',
  'release.pressSearch':
    'Pressione / para buscar; Enter libera a sessão ao vivo selecionada',
  'release.releasing': 'Liberando...',
  'release.title': 'Liberar Sessão',
  'session.limit.reached':
    'O limite de sessões ao vivo foi atingido. Libere uma sessão ociosa ou aguarde o término do trabalho ativo.',
  'session.limit.release': 'Liberar sessões ociosas',
  'dialog.footer.menu': 'Esc para menu',
  'dialog.footer.mcpServers':
    '↑↓ para navegar · Enter para detalhes · r para atualizar · Esc para fechar',
  'dialog.footer.mcpSelect':
    '↑↓ para navegar · Enter para selecionar · Esc para voltar',
  'dialog.footer.modelFast':
    '↑↓ para navegar · / para buscar · c para personalizado · Enter para definir modelo rápido · Esc para cancelar',
  'dialog.footer.navSelectCancel':
    '↑↓ para navegar · Enter para selecionar · Esc para cancelar',
  'dialog.footer.navSelectClose':
    '↑↓ para navegar · Enter para selecionar · Esc para fechar',
  'dialog.footer.navSelectMenu':
    '↑↓ para navegar · Enter para selecionar · Esc para menu',
  'dialog.footer.navOpenClose':
    '↑↓ para navegar · Enter para abrir · Esc para fechar',
  'dialog.footer.navOpenMenu':
    '↑↓ para navegar · Enter para abrir · Esc para menu',
  'dialog.footer.back': 'Esc para voltar',
  'dialog.footer.backClose': 'Esc para fechar',
  'dialog.footer.saveClose':
    '↑↓ alternar campos · ⌘/Ctrl+Enter para salvar · Esc para fechar',
  'dialog.footer.saveMenu':
    '↑↓ alternar campos · ⌘/Ctrl+Enter para salvar · Esc para menu',
  'dialog.footer.search':
    'Digite para buscar · Enter para confirmar · Esc para limpar',
  'dialog.footer.select': 'Enter para selecionar',
  'editor.escClearHint': 'Pressione Esc novamente para limpar',
  'editor.hintCommands': 'comandos',
  'editor.hintFiles': 'Arquivos',
  'editor.hintNext': 'próximo',
  'editor.hintPrev': 'anterior',
  'editor.hintSearch': 'buscar',
  'editor.noHistory': 'Nenhum histórico correspondente',
  'editor.placeholder': 'Digite uma mensagem ou @ caminho de arquivo',
  'history.loadingEarlier': 'Carregando mensagens anteriores…',
  'history.openEarlier': 'Abrir histórico anterior',
  'history.loadEarlier': 'Carregar anterior',
  'history.loadNewer': 'Carregar mais recente',
  'history.returnLatest': 'Voltar para o mais recente',
  'history.viewUnavailable':
    'O histórico está temporariamente indisponível enquanto a sessão se reconecta ou corrige seu transcrito.',
  'history.snapshotView': 'Instantâneo histórico · somente leitura',
  'history.viewError':
    'Esta seção não pôde ser carregada. Mova a posição de leitura e tente novamente, ou volte para o mais recente.',
  'history.capacityReached':
    'Limite de exibição do histórico atingido. Mensagens anteriores continuam salvas.',
  'history.paginationError': 'Histórico anterior não pôde ser carregado.',
  'history.retry': 'Tentar novamente',
  'editor.shellPlaceholder': 'Digite o comando do terminal',
  'editor.send': 'Enviar mensagem',
  'editor.imagesSkipped': (v) =>
    `${v?.count ?? 0} arquivo(s) não estavam disponíveis e foram pulados.`,
  'editor.imagesReadFailed': (v) =>
    `${v?.count ?? 0} arquivo(s) não puderam ser lidos.`,
  'editor.imagesTooLarge': (v) =>
    `${v?.count ?? 0} arquivo(s) excederam o limite de tamanho de anexo.`,
  'editor.pastedTextShowInEditor': 'Exibir inline',
  'editor.connectionDisconnected':
    'Conexão interrompida. Tente novamente depois que ela se reconectar.',
  'editor.sessionLoading':
    'Sessão ainda está carregando. Tente novamente em breve.',
  'editor.processing': 'Processando. Novas mensagens serão enfileiradas.',
  'editor.searchHint':
    '↑/↓ selecionar · tab inserir · enter enviar · esc cancelar',
  'editor.searchLabel': 'busca reversa-i:',
  'editor.searchPlaceholder': 'digite para buscar...',
  'editor.historySection.pinned': 'Fixado',
  'editor.historySection.frequent': 'Frequentes',
  'editor.historySection.recent': 'Recentes',
  'editor.historyPin': 'Fixar',
  'editor.historyUnpin': 'Desfixar',
  'editor.historySend': 'Enviar agora',
  'editor.historyDelete': 'Remover do histórico',
  'editor.historyMore': 'Mais ações',
  'editor.historyCancel': 'Cancelar',
  'editor.historyDeletePrompt': 'Remover esta entrada do histórico?',
  'editor.historyDeleteConfirm': 'Remover',
  'editor.longSessionHintShort': 'Conversa longa. Tente uma nova.',
  'editor.longSessionHint':
    'Esta conversa está longa. Uma nova conversa pode dar melhores resultados.',
  'editor.continuationTitle':
    'Referenciar esta conversa e continuar em uma nova',
  'editor.continuationPrompt':
    'Por favor, leia a conversa anterior e continue de onde paramos.',
  'editor.continuationUnavailable':
    'Não foi possível ler a conversa anterior. Tente novamente ou remova a referência.',
  'editor.continuationAttachments':
    'Apenas texto e referências de arquivo podem ser movidos para uma nova conversa. Mantenha os demais anexos nesta conversa.',
  'editor.newSessionSuggestionTitle': 'Isso parece um novo tópico',
  'editor.newSessionSuggestionStart': 'Enviar em nova sessão',
  'editor.btwSuggestionTitle': 'Isso parece uma pergunta secundária',
  'editor.btwSuggestionSend': 'Perguntar com OBS',
  'quickActions.extensions': 'Extensões',
  'quickActions.help': 'Ajuda',
  'quickActions.auth': 'Autenticação',
  'quickActions.settings': 'Configurações',
  'quickActions.copy': 'Copiar saída',
  'quickActions.shellMode': 'Modo shell',
  'quickActions.exitShellMode': 'Sair do shell',
  'session.missing': 'A sessão atual não existe',
  'session.new': 'Nova sessão',
  'workspace.loadFailed': 'Falha ao carregar o espaço de trabalho',
  'workspace.notFound': 'Espaço de trabalho não encontrado',
  'workspace.notFoundDescription':
    'Este espaço de trabalho pode ter sido removido ou o link não é mais válido.',
  'workspace.loadFailedDescription':
    'O serviço do espaço de trabalho não pôde ser acessado. Verifique o daemon e tente novamente.',
  'scheduledTasks.title': 'Tarefas agendadas',
  'scheduledTasks.subtitle':
    'Execute tarefas automaticamente de acordo com um cronograma, ou dispare-as manualmente a qualquer momento.',
  'scheduledTasks.loading': 'Carregando…',
  'scheduledTasks.count': (v) => `Tarefas: ${v?.count ?? 0}`,
  'scheduledTasks.refresh': 'Atualizar',
  'scheduledTasks.new': 'Nova tarefa agendada',
  'scheduledTasks.createViaChat': 'Criar via chat',
  'scheduledTasks.chatStarter':
    'Me ajude a configurar uma tarefa agendada recorrente (mantenha-a por um longo prazo). O que quero: ',
  'scheduledTasks.name': 'Nome',
  'scheduledTasks.workspace': 'Espaço de trabalho',
  'scheduledTasks.workspaceFixedByHost': 'Fixado pelo host',
  'scheduledTasks.session.label': 'Conversa',
  'scheduledTasks.session.dedicated': 'Conversa de tarefa dedicada',
  'scheduledTasks.session.current': 'Conversa atual',
  'scheduledTasks.session.dedicatedHint':
    'As execuções são mantidas em uma conversa separada criada para esta tarefa.',
  'scheduledTasks.session.currentHint':
    'As execuções futuras continuam na conversa que está aberta agora.',
  'scheduledTasks.session.currentUnsupported':
    'O agendamento em conversa atual não está disponível neste daemon.',
  'scheduledTasks.session.currentUnavailable':
    'Abra uma conversa existente antes de selecionar a conversa atual.',
  'scheduledTasks.session.currentBusy':
    'Espere a vez atual ou a interação pendente terminar.',
  'scheduledTasks.session.currentIneligible':
    'Este tipo de conversa não pode ser proprietário de uma tarefa agendada.',
  'scheduledTasks.session.currentWorkspaceMismatch':
    'A conversa atual pertence a um espaço de trabalho diferente.',
  'scheduledTasks.session.currentAlreadyBound':
    'A conversa atual já está vinculada a uma tarefa agendada.',
  'scheduledTasks.taskId': 'ID da Tarefa',
  'scheduledTasks.schedule': 'Agendar',
  'scheduledTasks.type': 'Tipo',
  'scheduledTasks.status': 'Status',
  'scheduledTasks.namePlaceholder': 'Opcional — usa o prompt como padrão',
  'scheduledTasks.prompt': 'Comando',
  'scheduledTasks.promptPlaceholder': 'O que essa tarefa deve fazer?',
  'workflowRuns.title': 'Fluxos de Trabalho',
  'workflowRuns.saved': 'Salvo',
  'workflowRuns.active': 'Em andamento',
  'workflowRuns.history': 'Histórico',
  'workflowRuns.create': 'Novo',
  'workflowRuns.refresh': 'Atualizar',
  'workflowRuns.loading': 'Carregando execuções do fluxo de trabalho…',
  'workflowRuns.loadFailed':
    'Falha ao carregar execuções do fluxo de trabalho.',
  'workflowRuns.noSession':
    'Abra uma sessão neste projeto para visualizar suas execuções do fluxo de trabalho.',
  'workflowRuns.emptyActive':
    'Nenhum fluxo de trabalho está em execução no momento.',
  'workflowRuns.emptyHistory':
    'Nenhum registro de execução de fluxo de trabalho salvo ainda.',
  'workflowRuns.emptySaved':
    'Nenhum fluxo de trabalho reutilizável salvo ainda.',
  'workflowRuns.emptySavedHint':
    'Selecione Novo para criar um com Qwen Code, salvar uma execução concluída do terminal ou adicionar um arquivo .js em .qwen/workflows.',
  'workflowRuns.project': 'Projeto',
  'workflowRuns.user': 'Usuário',
  'workflowRuns.projectDescription': 'Disponível neste projeto',
  'workflowRuns.userDescription': 'Disponível em vários projetos',
  'workflowRuns.extension': 'Extensão',
  'workflowRuns.extensionDescription': 'Fornecido por uma extensão instalada',
  'workflowRuns.detail.toggle': (v) =>
    `Mostrar detalhes de ${v?.['name'] ?? ''}`,
  'workflowRuns.detail.loading': 'Carregando definição do fluxo de trabalho…',
  'workflowRuns.detail.unavailable':
    'Esta definição de fluxo de trabalho não está mais disponível.',
  'workflowRuns.detail.loadFailed':
    'Não foi possível ler a definição do fluxo de trabalho.',
  'workflowRuns.detail.retry': 'Tentar novamente',
  'workflowRuns.detail.noDescription':
    'Este fluxo de trabalho não declara nenhuma descrição.',
  'workflowRuns.detail.whenToUse': 'Quando usar',
  'workflowRuns.detail.metaError': (v) =>
    `O bloco de metadados não pôde ser parseado: ${v?.error ?? ''}`,
  'workflowRuns.detail.phases': (v) => `Fases (${v?.count ?? 0})`,
  'workflowRuns.detail.recentRuns': 'Execuções recentes',
  'workflowRuns.detail.noRuns': 'Nenhuma execução nesta sessão ainda.',
  'workflowRuns.detail.viewRuns': (v) =>
    `Ver ${v?.count ?? 0} ${v?.count === 1 ? 'execução' : 'execuções'} no Histórico`,
  'workflowRuns.detail.showSource': 'Mostrar fonte',
  'workflowRuns.detail.hideSource': 'Esconder fonte',
  'workflowRuns.run': 'Executar',
  'workflowRuns.starting': 'Iniciando…',
  'workflowRuns.runNamed': (v) => `Executar ${v?.['name'] ?? ''}`,
  'workflowRuns.startFailed':
    'O fluxo de trabalho salvo não pôde ser iniciado. Atualize e tente novamente.',
  'scheduledTasks.reference.extension': 'Extensões',
  'scheduledTasks.reference.skill': 'Habilidades',
  'scheduledTasks.reference.mcp': 'MCP',
  'scheduledTasks.referencePicker': 'Seletor de referência',
  'scheduledTasks.reference.remove': 'Remover',
  'scheduledTasks.reference.loading': 'Carregando…',
  'scheduledTasks.reference.empty': 'Nenhum item disponível.',
  'scheduledTasks.frequency': 'Frequência',
  'scheduledTasks.freq.daily': 'Diário',
  'scheduledTasks.freq.weekdays': 'Dias úteis',
  'scheduledTasks.freq.weekly': 'Semanal',
  'scheduledTasks.freq.hourly': 'Horário',
  'scheduledTasks.freq.minutes': 'A cada N minutos',
  'scheduledTasks.freq.custom': 'Personalizado (cron)',
  'scheduledTasks.time': 'Horário',
  'scheduledTasks.weekday': 'Dia da semana',
  'scheduledTasks.interval': 'Minutos',
  'scheduledTasks.cron': 'Expressão cron',
  'scheduledTasks.weekdayNames': 'Dom,Seg,Ter,Qua,Qui,Sex,Sáb',
  'scheduledTasks.human.daily': (v) => `Diariamente às ${v?.time ?? ''}`,
  'scheduledTasks.human.weekdays': (v) => `Dias úteis às ${v?.time ?? ''}`,
  'scheduledTasks.human.weekly': (v) =>
    `A cada ${v?.day ?? ''} às ${v?.time ?? ''}`,
  'scheduledTasks.human.hourly': (v) => `Horariamente às :${v?.min ?? '00'}`,
  'scheduledTasks.human.everyMinutes': (v) => `A cada ${v?.n ?? ''} minuto`,
  'scheduledTasks.never': 'Nunca executar',
  'scheduledTasks.repeats': 'Repetições',
  'scheduledTasks.runsOnce': 'Executa uma vez',
  'scheduledTasks.list.search': 'Nome, prompt, espaço de trabalho ou #PR',
  'scheduledTasks.list.filters': 'Filtros',
  'scheduledTasks.list.clear': 'Limpar filtros',
  'scheduledTasks.list.empty': 'Nenhuma tarefa correspondente',
  'scheduledTasks.list.all': 'Todos',
  'scheduledTasks.list.enabled': 'Ativado',
  'scheduledTasks.list.paused': 'Pausado',
  'scheduledTasks.list.attention': 'Precisa de atenção',
  'scheduledTasks.list.mode': 'Modo de sessão',
  'scheduledTasks.list.feature': 'Recurso',
  'scheduledTasks.list.gate': 'Portão',
  'scheduledTasks.list.webhook': 'Webhook',
  'scheduledTasks.list.watch': 'Monitoramento de PR',
  'scheduledTasks.list.created': 'Mais recentes primeiro',
  'scheduledTasks.list.next': 'Próxima execução',
  'scheduledTasks.list.recent': 'Última ativação',
  'scheduledTasks.list.first': 'Precisa de atenção primeiro',
  'scheduledTasks.more': 'Mais ações de tarefa',
  'scheduledTasks.triggered': 'Acionado',
  'scheduledTasks.noTrigger': 'Nenhum gatilho registrado',
  'scheduledTasks.dispatchFailed': 'Envio falhou · sem sessão',
  'scheduledTasks.fallback': 'Retornou para sessão da tarefa',
  'scheduledTasks.quiet': 'Gate silencioso · nenhum prompt enviado',
  'scheduledTasks.delivered': 'Gate entregue',
  'scheduledTasks.runDiag.withheld':
    'Pulado. Verifique as pré-condições da tarefa.',
  'scheduledTasks.runDiag.gateFailed':
    'Falha no portão — verifique o comando do portão e suas dependências.',
  'scheduledTasks.runDiag.gateBlocked':
    'Portão bloqueado — verifique a confiança do espaço de trabalho e as permissões do comando.',
  'scheduledTasks.runKind.catchUp': 'Recuperação (atrasado)',
  'scheduledTasks.runKind.manual': 'Manual',
  'scheduledTasks.runKind.withheld': 'Pulado',
  'scheduledTasks.runKind.gateFailed': 'Porteira falhou',
  'scheduledTasks.runKind.gateBlocked': 'Porteira bloqueada',
  'scheduledTasks.runKind.sessionDispatchFailed':
    'Nova sessão falhou, não foi enviada. Verifique o modelo e o grupo antes de tentar novamente.',
  'scheduledTasks.runKind.sessionDispatchFallback':
    'Nova sessão falhou. Recorreu à sessão da tarefa. Verifique-a antes de tentar novamente.',
  'scheduledTasks.summary': 'Resumo da configuração',
  'scheduledTasks.advanced': 'Configurações avançadas',
  'scheduledTasks.sessionModel': 'Use o modelo da sessão',
  'scheduledTasks.oneShotSchedule': (v) =>
    `Executa uma vez na próxima correspondência (${v?.schedule})`,
  'scheduledTasks.previousCheck': (v) => `Verificação anterior · ${v?.result}`,
  'scheduledTasks.confirmOneShot': (v) =>
    `Executar “${v?.name}” agora? Isso usa sua única execução. Não será executado no horário agendado.`,
  'scheduledTasks.nextRunLocal': (v) =>
    `Próxima execução: ${v?.when} (horário local do navegador)`,
  'scheduledTasks.dailyTriggers': (v) =>
    `${v?.count} gatilhos agendados por dia (24 horas).`,
  'scheduledTasks.gateTip': 'O gate pode pular execuções quando nada muda.',
  'scheduledTasks.lastFired': (v) => `Última execução: ${v?.when ?? ''}`,
  'scheduledTasks.lastChecked': (v) =>
    `Verificado pela última vez: ${v?.when ?? ''}`,
  'scheduledTasks.runNow': 'Executar agora',
  'scheduledTasks.enable': 'Ativar',
  'scheduledTasks.disable': 'Desativar',
  'scheduledTasks.delete': 'Excluir',
  'scheduledTasks.deleteConfirmTitle': 'Excluir tarefa agendada',
  'scheduledTasks.deleteConfirm': (v) =>
    `Excluir a tarefa agendada "${v?.['name'] ?? ''}"?`,
  'scheduledTasks.deletedSnapshot':
    'Esta tarefa agendada foi excluída. Exibindo a captura de tela do momento em que foi criada.',
  'scheduledTasks.sessionScopedSnapshot':
    'Esta é uma tarefa agendada com escopo de sessão. Exibindo a captura de tela do momento em que foi criada.',
  'scheduledTasks.empty':
    'Ainda não há tarefas agendadas. Crie uma para começar.',
  'scheduledTasks.create': 'Criar',
  'scheduledTasks.creating': 'Criando…',
  'scheduledTasks.cancel': 'Cancelar',
  'scheduledTasks.error.invalidSchedule': 'Agenda inválida',
  'scheduledTasks.error.workspaceUnavailable':
    'O espaço de trabalho selecionado está indisponível ou não confiável',
  'scheduledTasks.error.emptyPrompt': 'Um prompt é obrigatório',
  'scheduledTasks.error.gateUnavailable':
    'Este daemon não aceita alterações de gate; desfaça a alteração de gate ou reconecte-se a um daemon que suporte comandos de gate',
  'scheduledTasks.error.promptTooLong': (v) =>
    `O prompt excede o limite de ${v?.max ?? 100_000} caracteres`,
  'scheduledTasks.error.goalActive':
    'Não é possível iniciar uma tarefa agendada enquanto uma meta estiver ativa.',
  'scheduledTasks.error.toggleFailed': 'Falha ao atualizar a tarefa',
  'scheduledTasks.error.deleteFailed': 'Falha ao excluir a tarefa',
  'scheduledTasks.edit': 'Editar',
  'scheduledTasks.editTitle': 'Editar tarefa agendada',
  'scheduledTasks.save': 'Salvar',
  'scheduledTasks.saving': 'Salvando…',
  'scheduledTasks.runHistory': (v) =>
    `Histórico de execuções (${v?.count ?? 0})`,
  'scheduledTasks.viewHistory': (v) => `Ver conversa (${v?.count ?? 0})`,
  'scheduledTasks.viewHistoryEmpty': 'Ver conversa',
  'scheduledTasks.viewHistoryHint':
    'Abra a sessão da tarefa para ver suas execuções',
  'scheduledTasks.openRunSession': 'Abrir esta sessão de execução',
  'scheduledTasks.runContext.title': 'Execução de tarefa agendada',
  'scheduledTasks.runContext.taskId': 'ID da tarefa',
  'scheduledTasks.runContext.schedule': 'Agendar',
  'scheduledTasks.runContext.triggeredAt': 'Disparado',
  'scheduledTasks.runContext.trigger.scheduled': 'Agendado',
  'scheduledTasks.runContext.trigger.manual': 'Executar manualmente',
  'scheduledTasks.error.runFailed': 'Falha ao registrar a execução',
  'scheduledTasks.error.oneShotConsumedButFailed':
    'A tarefa foi excluída, mas o aviso não pôde ser entregue — ela nunca foi executada. Crie novamente para tentar de novo.',
  'scheduledTasks.dueNow': 'Vence agora',
  'scheduledTasks.dur.d': 'd',
  'scheduledTasks.dur.h': 'h',
  'scheduledTasks.dur.m': 'm',
  'scheduledTasks.dur.s': 's',
  'scheduledTasks.runIn': 'Executar em',
  'scheduledTasks.sessionMode.perRun': 'Uma nova sessão a cada execução',
  'scheduledTasks.sessionMode.persistent': 'Sessão persistente da tarefa',
  'scheduledTasks.sessionMode.perRun.hint':
    'Cada execução recebe um contexto limpo e sua própria conversa.',
  'scheduledTasks.sessionMode.persistent.hint':
    'Todas as execuções continuam na mesma conversa de tarefa.',
  'scheduledTasks.model': 'Model',
  'scheduledTasks.model.workspaceDefault': 'Padrão do espaço de trabalho',
  'scheduledTasks.model.hint':
    'O modelo selecionado é aplicado quando cada nova sessão de execução é criada.',
  'scheduledTasks.group': 'Grupo de sessões',
  'scheduledTasks.group.none': 'Sem grupo',
  'scheduledTasks.group.create': 'Criar um novo grupo…',
  'scheduledTasks.group.name': 'Nome do novo grupo',
  'scheduledTasks.group.color': 'Cor do grupo',
  'scheduledTasks.group.hint':
    'Cada conversa de execução é colocada neste grupo.',
  'scheduledTasks.group.nameRequired': 'Insira um nome para o novo grupo.',
  'scheduledTasks.routing.loading': 'Carregando modelos e grupos…',
  'scheduledTasks.delivery.channel': 'Canal de entrega',
  'scheduledTasks.delivery.addChannel': 'Adicionar canal de entrega',
  'scheduledTasks.delivery.chooseChannel': 'Escolha um canal',
  'scheduledTasks.delivery.removeChannel': (v) => `Remover ${v?.channel ?? ''}`,
  'scheduledTasks.delivery.multiHint':
    'Envie a resposta final de uma execução agendada bem-sucedida para cada destino selecionado.',
  'scheduledTasks.delivery.limit': (v) =>
    `Você pode selecionar até ${v?.count ?? 0} Canais.`,
  'scheduledTasks.delivery.configuredGroupHint':
    'As mensagens são enviadas para o grupo configurado para este Canal.',
  'scheduledTasks.delivery.configuredEndpointHint':
    'As mensagens são enviadas para o ponto de extremidade configurado para este Canal.',
  'scheduledTasks.delivery.endpoint': 'Ponto de extremidade',
  'scheduledTasks.delivery.configuredHint':
    'As mensagens são enviadas para o destino configurado para este Canal.',
  'scheduledTasks.delivery.useConfiguredDestination':
    'Use o destino configurado',
  'scheduledTasks.delivery.differentConfiguredDestination':
    'Este destino salvo é diferente do destino configurado para o Canal.',
  'scheduledTasks.delivery.off': 'Entrega desativada',
  'scheduledTasks.delivery.hint':
    'Envie a resposta final de uma execução agendada bem-sucedida para este destino. A entrega depende do Canal e não garante o recebimento.',
  'scheduledTasks.delivery.unavailable':
    'Este daemon não suporta alterações de entrega por Canal.',
  'scheduledTasks.delivery.discardChanges': 'Descartar alterações de entrega',
  'scheduledTasks.delivery.perRun':
    'Uma nova sessão a cada execução não suporta entrega por Canal. Escolha uma sessão persistente ou desative a entrega antes de salvar.',
  'scheduledTasks.delivery.required':
    'Escolha um Canal e informe um ID de destino.',
  'scheduledTasks.delivery.whitespace':
    'Este ID possui espaços em branco no início ou no final, que serão enviados como parte do destino.',
  'scheduledTasks.delivery.trimWhitespace':
    'Remover espaços em branco ao redor',
  'scheduledTasks.delivery.loading': 'Carregando canais…',
  'scheduledTasks.delivery.loadingContacts': 'Carregando destinos sugeridos…',
  'scheduledTasks.delivery.channelsFailed':
    'Não foi possível carregar os canais. Feche e reabra o formulário para tentar novamente; a entrega existente é preservada.',
  'scheduledTasks.delivery.noChannels':
    'Nenhum canal está configurado neste espaço de trabalho. Configure um em Canais primeiro.',
  'scheduledTasks.delivery.targetUnavailable':
    'Este canal não está disponível neste espaço de trabalho. O destino salvo é preservado; você pode escolher outro canal ou desativar a entrega.',
  'scheduledTasks.delivery.notObserved':
    'Este destino não está entre as sugestões recentes. Seu ID é preservado; a descoberta de contatos não é necessária para a entrega.',
  'scheduledTasks.delivery.suggestion': 'Destino sugerido',
  'scheduledTasks.delivery.manual': 'Insira um ID de destino abaixo',
  'scheduledTasks.delivery.contactsFailed':
    'Não foi possível carregar as sugestões. Você ainda pode inserir um ID de destino; a entrega existente é preservada.',
  'scheduledTasks.delivery.suggestionsHint':
    'As sugestões vêm de contatos recentemente observados. Você também pode inserir um usuário ou ID de chat conhecido, suportado pelo Canal.',
  'scheduledTasks.delivery.type': 'Tipo de destino',
  'scheduledTasks.delivery.id': 'ID de destino',
  'scheduledTasks.delivery.user': 'Usuário',
  'scheduledTasks.delivery.chat': 'Conversa',
  'scheduledTasks.delivery.cardPrefix': 'Entrega:',
  'scheduledTasks.gate': 'Comando de gate (opcional)',
  'scheduledTasks.gatePlaceholder':
    'por exemplo ./check-pr.sh 15057 — um comando que imprime apenas o que mudou',
  'scheduledTasks.gate.hint':
    'Executa a partir do diretório do projeto antes de cada disparo agendado, fora do modelo. Saída 0 com saída acorda a sessão com essa saída anexada como dado; saída 0 sem nada no stdout pula o disparo sem turno; uma saída diferente de zero reporta apenas o stderr, e somente quando o gate começar a falhar. Ele roda sem supervisão apenas onde a sessão rodaria o mesmo comando sem perguntar — uma regra salva do tipo Monitor(…) ou Bash(…), um comando somente leitura, ou uma sessão auto ou yolo; caso contrário, todo disparo é bloqueado.',
  'scheduledTasks.gate.cardPrefix': 'Portão:',
  'watchManagement.all': 'Todos',
  'watchManagement.attention': 'Precisa de atenção',
  'watchManagement.fixing': 'Corrigindo',
  'watchManagement.normal': 'Observando',
  'watchManagement.ended': 'Concluído',
  'watchManagement.search': 'Buscar #número, repositório ou título da sessão',
  'watchManagement.noResults': 'Nenhum watch correspondente',
  'watchManagement.here': 'Esta sessão',
  'watchManagement.other': 'Outra sessão',
  'watchManagement.interval': (v) => `A cada ${v?.minutes} min`,
  'watchManagement.inPlace': 'No local',
  'watchManagement.worktree': 'Árvore de trabalho separada',
  'watchManagement.reply': 'Responder',
  'watchManagement.resolve': 'Resolver threads',
  'watchManagement.on': 'Ligado',
  'watchManagement.off': 'Desligado',
  'watchManagement.passing': 'CI aprovado',
  'watchManagement.none': 'Nenhuma verificação',
  'autofixPrWatches.title': 'Vínculos de PR',
  'autofixPrWatches.description':
    'Sessões vinculadas, Verificar e Autofixar vínculos, e eventos recentes do Canal GitHub. Estar em observação não significa estar em execução.',
  'prLinks.bound': 'Vinculado',
  'prLinks.verify': 'Verificar watch',
  'prLinks.unknown': 'Desconhecido',
  'prLinks.partial':
    'Alguns links PR ou histórico de canais não estão disponíveis.',
  'prLinks.threads': 'Fios não resolvidos',
  'prLinks.conflicts': 'Status de mesclagem',
  'prLinks.history': 'Canais recentes',
  'prLinks.mergeable.mergeable': 'Mesclável',
  'prLinks.mergeable.conflicting': 'Conflitante',
  'prLinks.lifecycle.link': 'Vincular tarefa (desativar ao fechar ou mesclar)',
  'prLinks.lifecycle.pause': 'Pausar tarefa',
  'prLinks.lifecycle.resume': 'Retomar tarefa',
  'prLinks.lifecycle.stop': 'Desativar e desvincular',
  'prLinks.lifecycle.stale': 'Tarefa alterada — atualizar e tentar novamente.',
  'prLinks.lifecycle.unlinked': 'Desvinculado',
  'prLinks.role.fix': 'Correção automática',
  'prLinks.role.review': 'Revisar',
  'prLinks.role.verify': 'Verificar',
  'prLinks.state.active': 'Ativo',
  'prLinks.state.paused': 'Suspenso',
  'prLinks.state.closed': 'Fechado',
  'prLinks.state.merged': 'Fundido',
  'prLinks.state.disabled': 'Desativado',
  'autofixPrWatches.rowKind': 'Correção automática',
  'autofixPrWatches.empty':
    'Ainda não há monitor /autofix-pr. Execute /autofix-pr <PR> em uma sessão para iniciar um.',
  'autofixPrWatches.loadFailed': 'Não foi possível carregar os monitores de PR',
  'autofixPrWatches.unreadable': (v) =>
    `Não foi possível ler o PR #${v?.pr ?? ''}: ${v?.error ?? ''}`,
  'autofixPrWatches.phase.merged': 'PR mesclado — o monitor pode ser parado',
  'autofixPrWatches.phase.closed': 'PR fechado — o monitor pode ser parado',
  'autofixPrWatches.phase.ended': (v) => `Parado: ${v?.reason ?? ''}`,
  'autofixPrWatches.phase.unscheduled': 'Nenhuma verificação agendada',
  'autofixPrWatches.phase.fixing': (v) =>
    `Corrigindo em segundo plano (${v?.minutes ?? 0} min)`,
  'autofixPrWatches.phase.fixingStarting': 'Corrigindo em segundo plano',
  'autofixPrWatches.phase.abandonedFix':
    'Uma correção em segundo plano ficou pendente — a próxima rodada a refaz',
  'autofixPrWatches.phase.watching': 'Assistindo',
  'autofixPrWatches.phase.idle': 'Não verificado recentemente',
  'autofixPrWatches.health.initializing': 'Primeira rodada',
  'autofixPrWatches.health.watching': 'Assistindo',
  'autofixPrWatches.health.fixing': 'Corrigindo',
  'autofixPrWatches.health.stalled': 'Interrompido',
  'autofixPrWatches.health.degraded': 'Degradação',
  'autofixPrWatches.health.needs_human': 'Precisa da sua decisão',
  'autofixPrWatches.health.paused': 'Pausado',
  'autofixPrWatches.health.completed': 'Concluído',
  'autofixPrWatches.manualRecovery':
    'Não é possível retomar aqui. Verifique este PR e seu agendamento na sessão original antes de retomar.',
  'autofixPrWatches.pushes': (v) => `Envia ${v?.count ?? 0}/${v?.max ?? 0}`,
  'autofixPrWatches.lastCheck': (v) => `Última verificação ${v?.when ?? ''}`,
  'autofixPrWatches.neverChecked': 'Ainda não verificado',
  'autofixPrWatches.lastRound': (v) => `Última rodada ${v?.when ?? ''}`,
  'autofixPrWatches.needsHuman': (v) =>
    `Precisa da sua decisão (${v?.count ?? 0})`,
  'autofixPrWatches.staleTask':
    'Esta tarefa não aciona mais o relógio; ela para no próximo disparo.',
  'autofixPrWatches.openSession': 'Abrir sessão',
  'autofixPrWatches.stop': 'Parar relógio',
  'autofixPrWatches.stopHint': (v) =>
    `Executa /autofix-pr parar ${v?.pr ?? ''} na sessão que possui o relógio`,
  'autofixPrWatches.outsideDaemon':
    'Pertence a uma sessão fora deste Web Shell (um terminal, por exemplo): pare lá.',
  'autofixPrWatches.stopFailed': 'Não foi possível parar o relógio',
  'autofixPrWatches.noOwner': (v) =>
    `Nenhuma sessão deste Web Shell a executa. Em uma sessão do seu espaço de trabalho, /autofix-pr parar ${v?.pr ?? ''} a limpa, ou /autofix-pr retomar ${v?.pr ?? ''} a inicia novamente.`,
  'autofixPrWatches.addWatch': 'Monitorar um PR',
  'autofixPrWatches.resume': 'Resumir watch',
  'autofixPrWatches.resumeHint': (v) =>
    `Executa /autofix-pr resume ${v?.pr ?? ''} para retomar esta assistência`,
  'autofixPrWatches.restart': 'Reiniciar watch',
  'autofixPrWatches.restartHint': (v) =>
    `Execute /autofix-pr ${v?.pr ?? ''} em uma nova sessão para voltar a monitorar.`,
  'autofixPrWatches.cleanUp': 'Limpar',
  'autofixPrWatches.cleanUpHint': (v) =>
    `Executa /autofix-pr stop ${v?.pr ?? ''} na sessão proprietária para limpar esta assistência`,
  'autofixPrWatches.cleanUpNewSessionHint': (v) =>
    `Executa /autofix-pr stop ${v?.pr ?? ''} em uma nova sessão para limpar este watch`,
  'autofixPrWatches.stopNewSessionHint': (v) =>
    `Executa /autofix-pr stop ${v?.pr ?? ''} em uma nova sessão para parar esta assistência`,
  'autofixPrWatches.resumeFailed': 'Não foi possível retomar a observação',
  'autofixPrWatches.startFailed': 'Não foi possível iniciar /autofix-pr',
  'autofixPrWatches.fleetPaused': 'Todas as observações de PR estão pausadas.',
  'autofixPr.action.resume': 'Retomar',
  'autofixPr.action.resumeHint': (v) =>
    `Retomar a assistência /autofix-pr do PR #${v?.number ?? ''}`,
  'autofixPr.action.watching': 'Observando',
  'autofixPr.action.fixing': 'Corrigindo',
  'autofixPr.action.retrying': 'Tentando novamente',
  'autofixPr.action.needsHuman': (v) => `Precisa de você (${v?.count ?? 0})`,
  'autofixPr.action.openWatchHint': (v) =>
    `Abrir a assistência /autofix-pr do PR #${v?.number ?? ''}`,
  'autofixPr.sessionTitle': (v) => `Acompanhar o PR #${v?.number ?? ''}`,
  'autofixPr.dialog.title': 'Acompanhar uma solicitação de retirada',
  'autofixPr.dialog.workspace': 'Espaço de trabalho',
  'autofixPr.dialog.prLabel': 'Solicitação de retirada',
  'autofixPr.dialog.prPlaceholder': 'URL do GitHub ou #número',
  'autofixPr.dialog.prInvalid':
    'Insira a URL de uma solicitação de retirada do GitHub ou um número de PR positivo.',
  'autofixPr.dialog.openPrs': 'Abrir solicitações de pull',
  'autofixPr.dialog.loadingPrs': 'Carregando solicitações de pull abertas…',
  'autofixPr.dialog.watchedBadge': 'Acompanhando',
  'autofixPr.dialog.mode': 'Modo',
  'autofixPr.dialog.modeWatch': 'Monitoramento contínuo',
  'autofixPr.dialog.modeOnce': 'Disparo único (--once)',
  'autofixPr.dialog.every': 'Intervalo de verificação (minutos)',
  'autofixPr.dialog.everyInvalid':
    'Escolha um de 1, 2, 5, 10, 15, 30 ou 60 minutos.',
  'autofixPr.dialog.reply': 'Responda aos comentários no PR',
  'autofixPr.dialog.instructions': 'Instruções adicionais (opcional)',
  'autofixPr.dialog.instructionsPlaceholder':
    'por exemplo, mantenha a API pública inalterada',
  'autofixPr.dialog.cancel': 'Cancelar',
  'autofixPr.dialog.submit': 'Começar a acompanhar',
  'autofixPr.dialog.openWatch': 'Abrir acompanhamento',
  'autofixPr.dialog.alreadyWatched':
    'Este pull request já possui um acompanhamento ativo.',
  'autofixPr.error.workspaceUnavailable':
    'O espaço de trabalho selecionado está indisponível ou não confiável.',
  'autofixPr.menu.resume': (v) =>
    `Retomar a assistência no PR #${v?.number ?? ''}`,
  'autofixPr.menu.openWatch': (v) =>
    `Observação da PR #${v?.number ?? ''} (${v?.status ?? ''})`,
  'sidebar.prWatchesActive': (v) =>
    `Observações de PR · ${v?.count ?? 0} ativo`,
  'sidebar.prWatchesNeedsHuman': (v) =>
    `Observações de PR · ${v?.count ?? 0} aguardando você`,
  'scheduledTasks.gate.notRunYet': 'gato ainda não executado',
  'scheduledTasks.gate.neverDelivered': 'nunca',
  'scheduledTasks.gate.lastFailed': 'última execução falhou',
  'scheduledTasks.gate.lastBlocked': 'bloqueado',
  'scheduledTasks.gate.status': (v) =>
    `silencioso ×${v?.quiet ?? 0} · último entregue ${v?.delivered ?? 'nunca'} · ${v?.failures ?? 0} ${v?.failures === 1 ? 'falha' : 'falhas'}`,
  'turnOutputs.filesEdited': (v) => `Editados ${v?.count ?? 0} arquivos`,
  'turnOutputs.imagePreview': 'Prévia de Imagem',
  'turnOutputs.viewChanges': 'Ver alterações',
  'turnOutputs.review': 'Alterações',
  'turnOutputs.reviewLatest': 'Ver alterações recentes do arquivo',
  'changeOverview.title': 'Visão geral de alterações',
  'changeOverview.uncommitted': 'Não comprometidas',
  'changeOverview.loading': 'Carregando alterações…',
  'changeOverview.notGit': 'Este espaço de trabalho não é um repositório git.',
  'changeOverview.loadFailed':
    'Não foi possível carregar a visão geral de alterações. Use a renovação para tentar novamente.',
  'changeOverview.empty': 'Nenhuma alteração neste escopo.',
  'changeOverview.files': (v) => pluralPt(v?.count, 'arquivo', 'arquivos'),
  'changeOverview.prUnavailable':
    'Lista de arquivos indisponível: não foi possível carregá-la. Use a renovação para tentar novamente.',
  'changeOverview.prUnavailableCli':
    'Lista de arquivos indisponível: o GitHub CLI (gh) não está instalado no host do daemon.',
  'changeOverview.prUnavailableRoute':
    'Lista de arquivos indisponível: este daemon é anterior à rota de lista de arquivos de PR.',
  'changeOverview.refresh': 'Renovar',
  'changeOverview.openPr': 'Abrir PR',
  'changeOverview.description':
    'Arquivos alterados e escala, por unidade de entrega.',
  'changeOverview.hiddenFiles': (v) =>
    `…e ${pluralPt(v?.count, 'arquivo adicional', 'arquivos adicionais')}`,
  'changeOverview.hiddenCommits': '…e mais commits',
  'codeReview.authoritativeVerdict': 'Veredito autoritativo',
  'codeReview.targetEffort': (v) =>
    `Alvo: ${v?.target ?? ''} · Esforço: ${v?.effort ?? ''}`,
  'codeReview.openReport': 'Abrir relatório em Markdown',
  'codeReview.loadingReport': 'Carregando relatório Markdown...',
  'codeReview.back': 'Voltar para a revisão',
  'codeReview.reviewCounts': 'Contagens de revisão',
  'codeReview.total': 'Total',
  'codeReview.confidence': (v) => `${v?.value ?? ''} confiança`,
  'codeReview.held': 'Retido',
  'codeReview.heldByMeasurement':
    'Retido por medição (não classificado como Crítico)',
  'codeReview.caps': 'Cápsulas',
  'codeReview.none': 'Nenhum',
  'codeReview.severity': 'Gravidade',
  'codeReview.confidenceLabel': 'Confiança',
  'codeReview.all': 'Todos',
  'codeReview.noMatches': 'Nenhum resultado corresponde a esses filtros.',
  'codeReview.source': (v) => `Fonte: ${v?.value ?? ''}`,
  'codeReview.failureScenario': 'Cenário de falha',
  'codeReview.witness': 'Testemunha',
  'codeReview.suggestedFix': 'Sugestão de correção',
  'codeReview.fixWitness': 'Provar testemunho',
  'codeReview.outcome': 'Resultado',
  'codeReview.locations': 'Locais',
  'codeReview.evidence': 'Evidências',
  'codeReview.notLinked': 'não vinculado',
  'codeReview.loadErrorTitle': 'Não foi possível exibir a revisão de código',
  'codeReview.loading': 'Carregando revisão de código...',
  'codeReview.artifactTruncated':
    'O artefato da revisão de código foi truncado e não pode ser validado.',
  'codeReview.reportTruncated': 'O relatório em Markdown foi truncado.',
  'codeReview.unavailable': (v) =>
    `Esta revisão de código não é mais autoritativa porque seu status de artefato é ${v?.status ?? 'desconhecido'}. Regenerar a revisão para visualizá-la.`,
  'codeReview.workspaceRequired':
    'Os artefatos da revisão de código devem ser arquivos legíveis no espaço de trabalho.',
  'sideTask.title': 'Tarefa lateral',
  'sideTask.description': 'Visualizar ou criar tarefas laterais',
  'sideTask.new': 'Novo',
  'sideTask.create': 'Nova tarefa lateral',
  'sideTask.archiveCompleted': 'Arquivar concluídas',
  'sideTask.archiveUnavailable':
    'Somente tarefas laterais concluídas podem ser arquivadas.',
  'webPreview.title': 'Pré-visualização na web',
  'webPreview.openHint': 'Pré-visualizar aplicativos web',
  'webPreview.address': 'URL de desenvolvimento',
  'webPreview.open': 'Abrir',
  'webPreview.refresh': 'Atualizar pré-visualização',
  'webPreview.desktop': 'Largura do espaço de trabalho',
  'webPreview.mobile': 'Largura mobile (390 px)',
  'webPreview.external': 'Abrir externamente',
  'webPreview.frame': 'Quadro da pré-visualização web',
  'webPreview.saved': 'Versão salva',
  'webPreview.savedFrame': 'Versão da página salva',
  'webPreview.savedUnavailable':
    'Esta versão salva está faltando ou foi alterada. Não pode ser aberta.',
  'webPreview.savedLoadFailed':
    'Não foi possível carregar esta versão salva. Tente novamente.',
  'webPreview.page': 'Prévia da aplicação',
  'webPreview.empty':
    'Inicie seu servidor de desenvolvimento e insira a URL dele acima.',
  'webPreview.reachable':
    'Use um endereço que este navegador consiga acessar. Para um servidor remoto, use sua URL acessível ou um túnel de porta existente.',
  'webPreview.fallback':
    'Página em branco? Verifique o servidor ou abra externamente. O endereço e a recarga usam a URL de entrada.',
  'webPreview.live':
    'Página ao vivo. Abrir um link de uma mensagem anterior exibe seu conteúdo atual, não uma versão salva.',
  'webPreview.invalidUrl':
    'Use um endereço de desenvolvimento HTTP/HTTPS separado com um nome de host ou endereço IPv4, sem credenciais de login. Os endereços do Web Shell e do daemon não podem ser pré-visualizados.',
  'webPreview.inspect': 'Inspecionar',
  'webPreview.inspectHint':
    'Clique em qualquer elemento na pré-visualização para enviar seu seletor e HTML ao chat',
  'webPreview.inspectLoopbackOnly':
    'O Inspect está disponível para servidores de desenvolvimento de loopback local (localhost / 127.0.0.1)',
  'webPreview.inspectActive':
    'Modo Inspect ativo — clique em um elemento para enviá-lo ao chat (Shift+clique para selecionar vários, Esc para cancelar).',
  'webPreview.diagnostics': 'Console',
  'webPreview.diagnosticsHint':
    'Capture erros do console e exceções de tempo de execução desta pré-visualização',
  'webPreview.diagnosticsEmpty':
    'Nenhum aviso do console ou erro de tempo de execução capturado ainda.',
  'webPreview.sendDiagnostics': 'Enviar para o chat',
  'webPreview.clearDiagnostics': 'Limpar diagnósticos capturados',
  'webPreview.bridgeFailed':
    'Não foi possível iniciar a ponte do inspetor de pré-visualização local.',
  'webPreview.stopCapture': 'Parar captura',
  'webPreview.stopCaptureHint':
    'Revogar a sessão da ponte de inspeção e retornar à pré-visualização direta',
  'artifact.selectionPromptPlaceholder': 'Pergunte ao Qwen sobre esta seleção…',
  'artifact.selectionPromptLabel': 'Instrução para o texto selecionado',
  'artifact.selectionMenuLabel': 'Ações de seleção',
  'artifact.selectionAddToChat': 'Adicionar ao chat',
  'artifact.selectionAddNote': 'Salvar anotação',
  'artifact.selectionAddNoteHint':
    'Digite uma anotação primeiro para salvá-la para revisão em lote',
  'artifact.selectionNotesCountOne': '1 anotação',
  'artifact.selectionNotesCount': (v) => `${v?.count ?? 0} anotações`,
  'artifact.selectionNotesShow': 'Mostrar anotações',
  'artifact.selectionNotesHide': 'Esconder anotações',
  'artifact.selectionNotesInsertAll': 'Inserir tudo no chat',
  'artifact.selectionNotesClearAll': 'Limpar tudo',
  'artifact.selectionNoteOutdated': 'Desatualizado',
  'artifact.selectionNoteOutdatedTitle': 'Este trecho mudou no documento',
  'artifact.selectionNoteLocate': 'Ir para o trecho',
  'artifact.selectionNoteInsert': 'Inserir no chat',
  'artifact.selectionNoteEdit': 'Editar anotação',
  'artifact.selectionNoteSave': 'Salvar',
  'artifact.selectionNoteCancel': 'Cancelar',
  'artifact.selectionNoteDelete': 'Remover anotação',
  'artifact.selectionActionRemove': 'Remover isto',
  'artifact.selectionActionRemovePrefix': 'Remover isto: ',
  'artifact.selectionActionGoDeeper': 'Ir mais fundo',
  'artifact.selectionActionGoDeeperPrefix': 'Ir mais fundo em isto: ',
  'artifact.selectionActionRephrase': 'Reescrever',
  'artifact.selectionActionRephrasePrefix': 'Reescrever isto: ',
  'terminal.title': 'Terminal',
  'terminal.open': 'Abrir um terminal',
  'terminal.notice.exited': (v) =>
    `Processo saiu com código ${v?.exitCode ?? '?'}`,
  'terminal.notice.error': (v) => `Erro: ${v?.message ?? ''}`,
  'terminal.notice.unknownError': 'Erro desconhecido',
  'terminal.notice.reconnecting': 'Conexão perdida — reconectando…',
  'terminal.notice.lost': 'Este terminal não está mais disponível.',
  'terminal.notice.protocolMismatch':
    'O protocolo do terminal foi alterado; reinicie o daemon e recarregue esta página.',
  'localFiles.device': 'No dispositivo',
  'localFiles.workspace': 'Espaço de trabalho',
  'localFiles.title': 'Arquivos locais',
  'localFiles.trigger': 'Arquivos locais',
  'localFiles.hint':
    'Permite que esta sessão leia e escreva em uma pasta na sua própria máquina. Os arquivos permanecem no seu computador; apenas o que o agente solicita é enviado para lá.',
  'localFiles.connect': 'Conectar uma pasta…',
  'localFiles.reconnect': 'Reconectar',
  'localFiles.disconnect': 'Desconectar',
  'localFiles.openInNewTab': 'Abrir em uma nova aba',
  'localFiles.directory': 'Pasta',
  'localFiles.browser.title': 'Navegar em arquivos locais',
  'localFiles.browser.description':
    'Navegar em arquivos no diretório local conectado.',
  'localFiles.browser.search': 'Buscar arquivos',
  'localFiles.browser.close': 'Fechar navegador de arquivos',
  'localFiles.browser.copyPath': 'Copiar caminho',
  'localFiles.browser.pathCopied': 'Caminho copiado',
  'localFiles.browser.pathCopyFailed': 'Não foi possível copiar o caminho',
  'localFiles.browser.reference': 'Referência',
  'localFiles.staleReference':
    'Uma referência para um arquivo local não está mais conectada. Remova-a e selecione o arquivo novamente.',
  'localFiles.browser.selectFile':
    'Selecione um arquivo para visualizar seu conteúdo.',
  'localFiles.browser.loading': 'Carregando…',
  'localFiles.browser.empty': 'Nenhum arquivo encontrado.',
  'localFiles.browser.noMatches': 'Nenhum arquivo correspondente encontrado.',
  'localFiles.browser.retry': 'Tentar novamente',
  'localFiles.browser.emptyDirectory': 'Pasta vazia',
  'localFiles.browser.truncated':
    'Alguns itens estão ocultos porque esta pasta está truncada.',
  'localFiles.browser.previewLoading': 'Carregando arquivo…',
  'localFiles.browser.previewTruncated':
    'Pré-visualização truncada; o arquivo tem mais conteúdo.',
  'localFiles.browser.emptyFile': '(arquivo vazio)',
  'localFiles.browser.lines': (v) =>
    `${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'linha' : 'linhas'}`,
  'localFiles.browser.expand': 'Expandir',
  'localFiles.browser.collapse': 'Recolher',
  'localFiles.examples': 'Inserir uma pergunta',
  'localFiles.analyze': 'Explicar a estrutura do diretório local conectado.',
  'localFiles.search': 'Buscar no diretório local conectado por: ',
  'localFiles.readme': 'Criar um README para o diretório local conectado.',
  'localFiles.tools': (v) => `${v?.count ?? 0} ferramentas`,
  'localFiles.status.idle': 'Não conectado',
  'localFiles.status.connecting': 'Conectando…',
  'localFiles.status.registering': 'Registrando…',
  'localFiles.status.connected': 'Conectado',
  'localFiles.status.reconnecting': 'Reconectando…',
  'localFiles.status.heldElsewhere': 'Conectado em outra aba',
  'localFiles.status.needsSession': 'Aguardando uma sessão',
  'localFiles.status.needsGesture': 'Reconecte para continuar',
  'localFiles.status.failed': 'Falhou',
  'localFiles.status.unavailable': 'Indisponível aqui',
  'localFiles.status.resolving': 'Resolvendo…',
  'localFiles.needsSessionHint':
    'Comece uma sessão primeiro. A ponte se conecta a exatamente uma sessão, portanto nenhuma outra sessão pode acessar seus arquivos.',
  'localFiles.blocker.insecureContext': (v) =>
    v?.localPort !== undefined
      ? `Esta página não está em um contexto seguro, então o navegador não concederá acesso a arquivos locais. Sirva o Web Shell via https, ou execute o comando do túnel SSH copiado e abra http://localhost:${v.localPort}.`
      : 'Esta página não está em um contexto seguro, então o navegador não concederá acesso a arquivos locais. Sirva o Web Shell via https, ou encaminhe a porta do daemon via SSH e abra http://localhost:<port>.',
  'localFiles.blocker.crossOriginFrame':
    'O acesso a arquivos locais está bloqueado dentro de um quadro de origem cruzada. Abra o Web Shell em uma aba separada do navegador para conectar um diretório.',
  'localFiles.blocker.unsupportedBrowser':
    'Este navegador não possui a File System Access API. Use o Chrome ou o Edge para conectar um diretório local.',
  'localFiles.blocker.mobileUnsupported':
    'Este navegador mobile não consegue montar um diretório local. Use o Web Shell em um computador de mesa com Chrome ou Edge.',
  'localFiles.blocker.mobileInsecureContext':
    'Esta página não está em um contexto seguro, então o navegador não concederá acesso a arquivos locais. Abra o Web Shell via https no Chrome 132+ no Android, ou use Chrome ou Edge no desktop (navegadores iOS não suportam acesso a diretórios).',
  'localFiles.blocker.workspaceIneligible':
    'O espaço de trabalho desta conversa não pode hospedar um diretório local (espaço de trabalho não confiável ou em execução). Use uma sessão em um espaço de trabalho regular e confiável em vez disso.',
  'localFiles.blocker.workspaceResolving':
    'Ainda não é conhecido a qual espaço de trabalho esta conversa pertence.',
  'localFiles.blocker.unsupportedDaemon':
    'Este daemon não anuncia a ponte de sistema de arquivos do cliente (client_mcp_over_ws). Inicie o daemon com QWEN_SERVE_CLIENT_MCP_OVER_WS=1 para habilitar arquivos locais.',
  'localFiles.changeDirectory': 'Alterar diretório…',
  'localFiles.session': 'Sessão',
  'localFiles.newSession': 'Nova sessão',
  'localFiles.retry': 'Tentar novamente',
  'localFiles.copyStartupCommand': 'Copiar comando de inicialização',
  'localFiles.copyTunnelCommand': 'Copiar comando do túnel SSH',
  'localFiles.copied': 'Comando copiado',
  'localFiles.copyFailed': 'Não foi possível copiar o comando',
  'localFiles.changeDirectoryFailed':
    'Não foi possível alterar o diretório. O diretório atual ainda está conectado.',
  'localFiles.changeDirectoryDeferred':
    'Alteração de diretório salva. Ela passa a valer assim que o espaço de trabalho terminar de resolver; até lá, o diretório atual permanece conectado.',
  'localFiles.gestureToast': (v) =>
    v?.name
      ? `O diretório local "${v.name}" precisa ser reconectado. Abra Arquivos locais para conceder acesso novamente.`
      : 'Os arquivos locais precisam ser reconectados. Abra Arquivos locais para conceder acesso novamente.',
  'files.delete': 'Excluir arquivo',
  'files.deleteTitle': 'Excluir arquivo?',
  'files.deleteWarning':
    'Isso excluirá o arquivo permanentemente. Não é possível desfazer.',
  'files.copyRelativePath': 'Copiar caminho relativo',
  'files.copyAbsolutePath': 'Copiar caminho absoluto',
  'files.reference': 'Referência',
  'files.title': 'Arquivos',
  'files.newFile': 'Novo arquivo',
  'files.edit': 'Editar arquivo',
  'files.newFolder': 'Nova pasta',
  'files.deleteMenu': 'Excluir',
  'files.deleteFolderTitle': 'Excluir pasta?',
  'files.deleteFolderWarning':
    'Esta pasta e todo o seu conteúdo serão permanentemente excluídos. Esta ação não pode ser desfeita.',
  'files.deleting': 'Excluindo…',
  'files.name': 'Nome',
  'files.create': 'Criar',
  'files.creating': 'Criando…',
  'files.destination': 'Criar em',
  'files.invalidName':
    'Insira um único nome sem barras ou caracteres de controle. “.” e “..” não são permitidos.',
  'files.uploadTo': 'Arraste arquivos para subir aqui',
  'files.description': 'Navegar pelos arquivos do espaço de trabalho',
  'files.filter': 'Filtrar arquivos…',
  'files.noMatches': 'Nenhum correspondência nos caminhos carregados',
  'files.resizeTree': 'Redimensionar pré-visualização de arquivo e árvore',
  'files.toggleTree': 'Alternar árvore de arquivos',
  'files.closePreview': 'Fechar pré-visualização de arquivo',
  'files.emptyDirectory': 'Pasta vazia',
  'files.incompleteDirectory': 'A listagem da pasta está incompleta',
  'files.loadMore': 'Carregar mais',
  'files.loadFailed': 'Não foi possível carregar o explorador de arquivos',
  'files.previewFailed': 'Falha ao pré-visualizar o arquivo',
  'files.previewAttachmentFailed': 'Falha ao pré-visualizar anexo',
  'files.reloadUnavailable':
    'A recarregação pode fazer você perder a conexão ou o estado da página do host. Feche Arquivos e reabra depois de atualizar o aplicativo.',
  'files.close': 'Fechar Arquivos',
  'files.sourceTooLarge':
    'Este arquivo excede o limite de 4 MiB para pré-visualização da fonte. Use Baixar no menu do arquivo para lê-lo localmente.',
  'activity.title': 'Atividade',
  'activity.open': 'Ver atividade',
  'activity.close': 'Fechar visualização de atividade',
  'activity.options': 'Opções de atividade',
  'activity.display': 'Exibir',
  'activity.priority': 'Prioridade',
  'activity.priorityOption': 'Seção de prioridade',
  'activity.pinned': 'Fixado',
  'activity.scheduled': 'Tarefas agendadas',
  'activity.reset': 'Resetar opções de exibição',
  'activity.clearRead': 'Limpar conversas lidas',
  'activity.markRead': 'Marcar todas como lidas',
  'activity.archive': 'Arquivar conversas',
  'activity.archiveTitle': 'Arquivar conversas?',
  'activity.archiveDescription': (v) =>
    `Arquivar ${v?.count ?? 0} conversões de prioridade. Conversas recentes e fixadas separadamente não estão incluídas.`,
  'activity.archiveRunning':
    'O trabalho em andamento nessas conversas será interrompido. Desfazer restaura as conversas, mas não reinicia o trabalho.',
  'activity.confirmArchive': 'Arquivar',
  'activity.confirmStopArchive': 'Parar e arquivar',
  'activity.cancel': 'Cancelar',
  'activity.undo': 'Desfazer',
  'activity.result': (v) =>
    `Com sucesso: ${v?.succeeded ?? 0} · Com falha: ${v?.failed ?? 0}`,
  'activity.actionFailed':
    'A ação falhou. Suas conversas continuam disponíveis; tente novamente.',
  'activity.readDone': 'Conversas de prioridade marcadas como lidas.',
  'activity.loading': 'Verificando conversas…',
  'activity.unavailable': 'Algumas conversas não estão disponíveis.',
  'activity.retry': 'Tentar novamente',
  'activity.empty': 'Nenhuma conversa precisa de atenção.',
  'activity.recentEmpty': 'Nenhuma conversa recente.',
  'activity.more': 'Ver mais',
  'activity.previewFailed': 'Pré-visualização indisponível',
  'activity.previewRetry': 'Tentar pré-visualização novamente',
  'activity.previewTooLarge':
    'Pré-visualização indisponível: transcrição muito grande',
  'activity.today': 'Hoje',
  'activity.yesterday': 'Ontem',
  'runningCommands.history.succeeded': (v) => `${v?.count} teve sucesso`,
  'runningCommands.history.failed': (v) => `${v?.count} falhou`,
  'runningCommands.history.cancelled': (v) => `${v?.count} foi cancelado`,
  'runningCommands.history.unknown': (v) => `${v?.count} desconhecido`,
  'runningCommands.history.first': 'Ir para o primeiro comando falhado',
  'runningCommands.history.poll': (v) =>
    `${v?.waits} · ${v?.waits === 1 ? 'aguardar' : 'aguarda'} · ${v?.checks} · ${v?.checks === 1 ? 'verificar' : 'verificações'}`,
  'rightPanel.add': 'Adicionar painel',
  'attachment.showPreview': 'Pré-visualizar',
  'attachment.showSource': 'Fonte',
  'attachment.previewUnsupported':
    'A pré-visualização não está disponível para este tipo de arquivo.',
  'attachment.readFailed': 'Falha ao ler o anexo.',
  'attachment.loadingFile': 'Carregando arquivo...',
  'attachment.loadingPreview': 'Carregando pré-visualização...',
  'pdf.previousPage': 'Página anterior',
  'pdf.nextPage': 'Próxima página',
  'pdf.openFull': 'Abrir PDF completo',
  'pdf.page': (v) => `Página do PDF ${v?.page ?? 1}`,
  'pdf.fileChanged':
    'Arquivo alterado durante o carregamento. Reabra a pré-visualização para tentar novamente.',
  'pdf.workerFailed': 'Não foi possível iniciar a pré-visualização do PDF.',
  'pdf.externalFontMap':
    'Este PDF precisa de um mapa de fontes. Abra o PDF completo para visualizá-lo.',
  'sideTask.creating': 'Criando tarefa lateral…',
  'sideTask.createFailed': 'Falha ao criar tarefa lateral',
  'sideTask.commandsLoadingTimedOut':
    'As informações do comando ainda não estão disponíveis. Seu prompt de tarefa lateral foi mantido e será verificado quando carregar.',
  'sideTask.promptFailed': 'Falha ao enviar a pergunta da tarefa lateral',
  'sideTask.renameFailed': 'Falha ao nomear tarefa lateral',
  'turnOutputs.preview': 'Pré-visualização',
  'turnOutputs.collapseFiles': 'Recolher arquivos',
  'turnOutputs.showMoreFiles': (v) => `Ver mais ${v?.count ?? 0} arquivos`,
  'turnOutputs.collapseArtifacts': 'Recolocar artefatos',
  'turnOutputs.showMoreArtifacts': (v) =>
    `Mostrar ${v?.count ?? 0} artefatos mais`,
  'turnOutputs.previousTurn': 'Turno anterior',
  'turnOutputs.fileCount': (v) => `${v?.count ?? 0} arquivos`,
  'turnOutputs.openFileTree': 'Abrir árvore de arquivos',
  'turnOutputs.closeFileTree': 'Fechar árvore de arquivos',
  'turnOutputs.artifactMissing': 'Arquivo não encontrado no espaço de trabalho',
  'turnOutputs.artifactChanged': 'Modificado desde o registro',
  'turnOutputs.artifactReference': 'Referência',
  'turnOutputs.artifactOversized': 'Dimensionado demais',
  'turnOutputs.artifactContentUnavailable': 'Indisponível',
  'turnOutputs.artifactUnavailable': (v) =>
    v?.path
      ? `Arquivo não encontrado no espaço de trabalho · ${v.path}`
      : 'Arquivo não encontrado no espaço de trabalho',
  'turnOutputs.sourceChanged': 'Fonte modificada desde a publicação',
  'turnOutputs.sourceMissing': 'Arquivo de origem ausente',
  'turnOutputs.sourceUnavailable': 'Arquivo de origem indisponível',
  'turnOutputs.downloadCurrentSource': 'Baixar fonte atual',
  'turnOutputs.downloadSourceChanged': (v) =>
    `Baixar ${v?.name ?? ''} (arquivo do espaço de trabalho modificado desde a publicação)`,
  'turnOutputs.downloadSourceMissing': (v) =>
    v?.path
      ? `Arquivo de origem não encontrado no espaço de trabalho: ${v.path}`
      : 'Arquivo de origem não encontrado no espaço de trabalho',
  'sidebar.label': 'Barra lateral do espaço de trabalho',
  'sidebar.home': 'Início',
  'sidebar.channelSettings': 'Configurações',
  'sidebar.liveSettings': 'Configurações',
  'sidebar.liveSettingsUnavailable':
    'As configurações de live não estão disponíveis neste servidor.',
  'sidebar.more': 'Mais',
  'sidebar.navigation': 'Navegação principal',
  'sidebar.toggleMenu': 'Alternar menu',
  'sidebar.newTask': 'Nova sessão',
  'sidebar.overloadPaused': 'Sistema sobrecarregado — novas tarefas suspensas',
  'sidebar.overloadDetail': (v) =>
    `Carga do host ${v?.['ratio'] ?? '?'}, p99 do event-loop ${v?.['lag'] ?? '?'} ms (${v?.['reason'] ?? 'desconhecido'}). Novas tarefas retomam quando a carga diminui.`,
  'sidebar.newWorktreeTask': 'Nova sessão de worktree',
  'sidebar.moveWorkspaceUp': 'Mover para cima',
  'sidebar.moveWorkspaceDown': 'Mover para baixo',
  'sidebar.plugins': 'Plugins',
  'sidebar.channels': 'Canais',
  'sidebar.channelEvents': 'Eventos de canal',
  'sidebar.sessionSource': 'Fonte da sessão',
  'sidebar.archiveSessionSource': 'Fonte da sessão arquivada',
  'sidebar.sessionSource.tasks': 'Tarefas',
  'sidebar.sessionSource.channels': 'Canais',
  'sidebar.channelType.other': 'Outros canais',
  'sidebar.live': 'Ao vivo',
  'sidebar.liveVoicePending': 'Chat de voz',
  'sidebar.project': 'Espaços de trabalho',
  'sidebar.pinnedSessions': 'Fixado',
  'sidebar.sessionSort': 'Ordenar sessões',
  'sidebar.sessionDisplay': 'Opções de exibição',
  'sidebar.rowLayout': 'Layout da sessão',
  'sidebar.compactRows': 'Compacto',
  'sidebar.detailedRows': 'Detalhado',
  'sidebar.groupBy': 'Agrupar por',
  'sidebar.groupWorkspace': 'Espaço de trabalho',
  'sidebar.groupActivityDate': 'Data da atividade',
  'sidebar.groupThisWeek': 'Esta semana',
  'sidebar.groupLast30Days': 'Últimos 30 dias',
  'sidebar.groupOlder': 'Mais antigo',
  'sidebar.recentConversations': 'Conversas recentes',
  'sidebar.sortBy': 'Ordenar por',
  'sidebar.sortActivity': 'Atividade recente',
  'sidebar.sortQuestion': 'Última pergunta',
  'sidebar.workspaceFilter': 'Espaço de trabalho',
  'sidebar.filterAll': 'Todos',
  'sidebar.restoreDefaults': 'Restaurar padrões',
  'sidebar.recentSessions': 'Recentes',
  'sidebar.standalonePinUnavailable':
    'A fixação de sessões sem espaço de trabalho ainda não é suportada.',
  'sidebar.workspaceSelectLabel': 'Espaço de trabalho',
  'sidebar.noWorkspace': 'Nenhum espaço de trabalho',
  'sidebar.liveSessions': 'Sessões ao vivo',
  'sidebar.noWorkspaceSessions': 'Sessões sem espaço de trabalho',
  'sidebar.copySessionId': 'Copiar ID da sessão',
  'sidebar.copySessionIdFailed': 'Falha ao copiar ID da sessão',
  'sidebar.sessionIdCopied': 'ID da sessão copiado',
  'sidebar.copySessionLink': 'Copiar link da sessão',
  'sidebar.sessionLinkCopied': 'Link da sessão copiado',
  'sidebar.sessionLinkCopyFailed': 'Falha ao copiar link da sessão',
  'sidebar.actionBusy': 'Ação em andamento',
  'sidebar.pullRequests': 'Pull requests',
  'sidebar.sessionDetails': 'Detalhes da sessão',
  'sidebar.workspaceUntrusted': 'não confiável',
  'sidebar.manageWorkspaces': 'Gerenciar espaços de trabalho…',
  'sidebar.collapseAllWorkspaces': 'Recolher todos os espaços de trabalho',
  'sidebar.expandAllWorkspaces': 'Expandir todos os espaços de trabalho',
  'sidebar.workspaceOrderError':
    'Não foi possível carregar ou salvar a ordem dos espaços de trabalho. Recarregue e tente novamente.',
  'sidebar.workspaceReadOnly': 'somente leitura',
  'sidebar.workspaceTrustToOpen':
    'Confie neste espaço de trabalho para abrir a sessão.',
  'sidebar.addWorkspace': 'Adicionar espaço de trabalho',
  'sidebar.newWorkspace': 'Novo espaço de trabalho',
  'sidebar.startFromScratch': 'Começar do zero',
  'sidebar.useExistingFolder': 'Usar uma pasta existente…',
  'sidebar.scratchOutcomeUnknownTitle':
    'Verificar criação do espaço de trabalho',
  'sidebar.scratchOutcomeUnknown':
    'A resposta do daemon foi interrompida. Verifique a lista atualizada de espaços de trabalho antes de criar outro espaço de trabalho.',
  'sidebar.scratchOutcomeRefresh': 'Atualizar lista de espaços de trabalho',
  'sidebar.scratchOutcomeAcknowledge':
    'Verifiquei a lista de espaços de trabalho',
  'sidebar.addWorkspaceTitle': 'Adicionar espaço de trabalho',
  'sidebar.addWorkspacePath': 'Caminho do diretório',
  'sidebar.addWorkspaceBrowse': 'Navegar…',
  'sidebar.addWorkspaceBrowsing': 'Escolhendo diretório…',
  'sidebar.addWorkspaceBrowseError':
    'Não foi possível abrir o seletor de pastas. Insira um caminho absoluto em vez disso.',
  'sidebar.addWorkspaceDisplayName': 'Nome de exibição (opcional)',
  'sidebar.addWorkspaceDisplayNameHint':
    'Exibido no Shell Web; o caminho do diretório permanece como a identidade do espaço de trabalho.',
  'sidebar.addWorkspaceRegister': 'Adicionar espaço de trabalho',
  'sidebar.addWorkspaceCancel': 'Cancelar',
  'sidebar.addWorkspaceError': 'Falha ao adicionar espaço de trabalho',
  'sidebar.addWorkspaceBusyError':
    'Outra operação de espaço de trabalho está em andamento',
  'sidebar.addWorkspacePersistenceError':
    'O daemon não confirmou o registro persistente do espaço de trabalho',
  'sidebar.addWorkspaceRefreshError':
    'Espaço de trabalho adicionado, mas a lista de espaços de trabalho não pôde ser atualizada',
  'sidebar.addWorkspaceAbsError':
    'Informe um caminho absoluto ou uma URL de espaço de trabalho SSH.',
  'sidebar.addWorkspaceHint':
    'Informe um caminho absoluto local ou ssh://user@host/absolute/projeto. A SSH exige autenticação por chave, uma chave de host confiável e Python 3 no computador remoto. Comandos de shell também exigem Bash; o Qwen não é necessário lá.',
  'sidebar.addWorkspaceSuggestions': 'Sugestões de diretório',
  'sidebar.addWorkspacePersist': 'Manter após reinício do daemon',
  'sidebar.addWorkspacePersistHint':
    'Persistir este registro de espaço de trabalho na configuração do daemon.',
  'sidebar.addWorkspaceAdding': 'Adicionando…',
  'sidebar.addWorkspaceSource': 'Fonte',
  'sidebar.addWorkspaceSourceDirectory': 'Diretório existente',
  'sidebar.addWorkspaceSourceGit': 'Repositório Git',
  'sidebar.gitCloneUrl': 'URL do repositório',
  'sidebar.gitCloneUrlPlaceholder': 'https://github.com/org/repo.git',
  'sidebar.gitCloneUrlHint':
    'URLs públicos, endereços do agente SSH e URLs que carregam seu próprio token funcionam. O daemon passa o token para o Git e nunca o grava no repositório clonado; credenciais do Git configuradas no host não são usadas.',
  'sidebar.gitCloneTarget': 'Clonar para',
  'sidebar.gitCloneTargetPlaceholder': '/absolute/path/for/new/repo',
  'sidebar.gitCloneTargetHint':
    'Um caminho absoluto que ainda não existe. O diretório pai dele já deve existir.',
  'sidebar.gitCloneTargetSuggestHint':
    'Digite um caminho pai para escolher entre suas subpastas.',
  'sidebar.gitCloneSubmit': 'Clonar e adicionar',
  'sidebar.gitCloneProgress': (vars) => `Clonando… ${vars?.percent}%`,
  'sidebar.gitCloneProgressLabel': 'Progresso da clonagem',
  'sidebar.gitCloneCancel': 'Cancelar clonagem',
  'sidebar.gitCloneCancelled': 'Clonagem cancelada.',
  'sidebar.gitCloneFailed': 'Falha na clonagem',
  'sidebar.gitCloneInvalidInput':
    'Insira uma URL do Git e um caminho de destino absoluto.',
  'sidebar.gitCloneInvalidTarget': 'Insira um caminho de destino absoluto.',
  'sidebar.gitCloneUnknown':
    'Não foi possível confirmar o resultado da clonagem. Verifique a lista de espaços de trabalho antes de tentar clonar novamente.',
  'sidebar.gitCloneJobGone':
    'Este trabalho de clonagem não está mais disponível, portanto seu resultado não pode ser confirmado. Verifique a lista de espaços de trabalho ou se o destino existe antes de tentar clonar novamente.',
  'sidebar.gitCloneRecheck': 'Verifique novamente',
  'sidebar.gitCloneBack': 'Voltar',
  'sidebar.gitCloneRegisterRetry': (vars) =>
    `Clonado para ${vars?.path}. Envie para registrá-lo.`,
  'workspaceHost.source': 'Pasta de origem',
  'workspaceHost.thisComputer': 'Este computador',
  'workspaceHost.folderOn': (vars) => `Pasta em ${vars?.address}`,
  'workspaceHost.folderOnThisComputer': 'Pasta neste computador',
  'workspaceHost.browseHint':
    'Escolha uma pasta abaixo, ou digite um caminho absoluto.',
  'workspaceHost.parent': 'Pasta raiz',
  'workspaceHost.addFolder': 'Adicionar esta pasta',
  'workspaceHost.noFolders': 'Nenhuma subpasta neste diretório.',
  'workspaceHost.folderListError':
    'Não foi possível ler as pastas deste computador. Verifique o caminho ou a conexão.',
  'workspaceHost.navigationUnavailable':
    'O armazenamento do navegador está indisponível, então o fluxo de pasta remota não pode continuar com segurança.',
  'workspaceHost.unsupported':
    'Este computador não suporta adicionar espaços de trabalho.',
  'workspaceHost.loadingFolders': 'Carregando pastas deste computador…',
  'workspaceHost.connectionError':
    'Não foi possível carregar as capacidades do espaço de trabalho deste computador.',
  'workspaceDirectories.title': 'Pastas do espaço de trabalho',
  'workspaceDirectories.description':
    'As ferramentas podem ler e editar essas pastas, além da raiz do espaço de trabalho. Novas sessões herdam essa lista.',
  'workspaceDirectories.warning':
    'Adicionar uma pasta amplia o acesso a arquivos além da raiz do espaço de trabalho. Adicione apenas pastas em que você confie.',
  'workspaceDirectories.primary': 'Principal',
  'workspaceDirectories.empty': 'Nenhuma pasta extra.',
  'workspaceDirectories.add': 'Adicionar pasta',
  'workspaceDirectories.addTitle': 'Adicionar pasta ao espaço de trabalho',
  'workspaceDirectories.addSubmit': 'Adicionar pasta',
  'workspaceDirectories.pathHint':
    'Insira um caminho absoluto na máquina que executa este espaço de trabalho.',
  'workspaceDirectories.remove': 'Remover diretório',
  'workspaceDirectories.loading': 'Carregando diretórios…',
  'workspaceDirectories.loadFailed':
    'Não foi possível carregar os diretórios do espaço de trabalho.',
  'workspaceDirectories.removeFailed': 'Não foi possível remover o diretório',
  'sidebar.removeWorkspace': 'Remover espaço de trabalho',
  'sidebar.workspaceActions': 'Ações do espaço de trabalho',
  'sidebar.renameWorkspace': 'Renomear…',
  'sidebar.renameWorkspaceTitle': 'Renomear espaço de trabalho',
  'sidebar.workspaceNamePrompt': 'Nome de exibição',
  'sidebar.workspaceNameHint': 'Deixe em branco para exibir o nome da pasta.',
  'sidebar.workspaceNameInvalid':
    'Os nomes não podem conter caracteres de controle.',
  'sidebar.renameWorkspaceFailed': 'Falha ao renomear o espaço de trabalho',
  'sidebar.copyWorkspacePath': 'Copiar caminho',
  'sidebar.copyWorkspacePathFailed':
    'Falha ao copiar o caminho do espaço de trabalho',
  'sidebar.openWorkspaceFolder': 'Abrir pasta',
  'sidebar.openWorkspaceFolderFailed':
    'Falhou ao abrir a pasta do espaço de trabalho',
  'sidebar.openWorkspaceFolderOpened': 'Abriu a pasta do espaço de trabalho',
  'sidebar.openWorkspaceTerminal': 'Abrir terminal',
  'sidebar.openWorkspaceTerminalFailed': 'Falhou ao abrir um terminal',
  'sidebar.openWorkspaceTerminalOpened':
    'Abriu um terminal no espaço de trabalho',
  'sidebar.manageWorkspace': 'Gerenciar',
  'sidebar.trustWorkspace': 'Confiar no espaço de trabalho',
  'sidebar.trustingWorkspace': 'Confiando…',
  'sidebar.reloadWorkspace': 'Recarregar runtime',
  'sidebar.reloadWorkspaceFailed':
    'Falha ao recarregar o runtime do espaço de trabalho',
  'sidebar.workspaceCount': (v) => `${v?.count ?? 0} espaços de trabalho`,
  'sidebar.sessionsRunning': (v) => `Sessões em execução: ${v?.count ?? 0}`,
  'sidebar.sessionsAttention': (v) =>
    `Sessões aguardando você: ${v?.count ?? 0}`,
  'sidebar.sessionsTotal': (v) =>
    `Sessões: ${v?.count ?? 0}${v?.truncated ? '+' : ''}`,
  'sidebar.overview.sessions': 'Sessões',
  'sidebar.overview.mcp': 'MCP',
  'sidebar.overview.skills': 'Habilidades',
  'sidebar.overview.extensions': 'Extensões',
  'sidebar.overview.channels': 'Canais',
  'sidebar.overview.context': 'Contexto',
  'sidebar.overview.hooks': 'Ganchos',
  'sidebar.overview.settings': 'Configurações',
  'sidebar.overview.mcpDetail': (v) =>
    `${v?.connected ?? 0} de ${v?.configured ?? 0} conectados` +
    (Number(v?.failed) > 0 ? `, ${v?.failed} falharam` : '') +
    (Number(v?.disabled) > 0 ? `, ${v?.disabled} desativados` : ''),
  'sidebar.overview.skillsDetail': (v) =>
    `${v?.enabled ?? 0} de ${v?.total ?? 0} ativados`,
  'sidebar.overview.extensionsDetail': (v) =>
    `${v?.active ?? 0} de ${v?.total ?? 0} ativos`,
  'sidebar.overview.channelsDetail': (v) =>
    `${v?.connected ?? 0} de ${v?.configured ?? 0} conectados` +
    (Number(v?.failed) > 0 ? `, ${v?.failed} falharam` : ''),
  'sidebar.overview.contextDetail': (v) =>
    `Arquivos de contexto: ${v?.files ?? 0}, regras: ${v?.rules ?? 0}`,
  'sidebar.overview.hooksDetail': (v) => `Hooks: ${v?.count ?? 0}`,
  'sidebar.overview.hooksDisabled': (v) =>
    `Hooks desativados: ${v?.count ?? 0}`,
  'sidebar.overview.hooksUntrusted': (v) =>
    `Hooks: ${v?.count ?? 0}, não carregados: ${v?.untrusted ?? 0} (pasta não confiável). Ative security.folderTrust.enabled e confie na pasta ou execute qwen interativamente para revisar.`,
  'sidebar.overview.hooksBroken': (v) =>
    `Hooks: ${v?.count ?? 0}, com falha: ${v?.broken ?? 0}. Abra o gerenciamento de hooks para desativá-los ou corrigi-los.`,
  'sidebar.overview.openFacet': (v) =>
    `Gerencie ${v?.facet ?? ''} para ${v?.workspace ?? ''}: ${v?.detail ?? ''}`,
  'sidebar.forceRemoveWorkspace': 'Remover à força',
  'sidebar.removeWorkspaceTitle': 'Remover espaço de trabalho',
  'sidebar.removeWorkspaceConfirm': (v) =>
    `“${v?.['name'] ?? ''}” ainda possui recursos de execução ativos. A remoção à força os encerrará.`,
  'sidebar.removeWorkspaceBusy': (v) =>
    `“${v?.['name'] ?? ''}” ainda possui recursos de execução ativos. A remoção à força os encerrará.`,
  'sidebar.removeWorkspaceCurrentSession':
    'Mude para outro espaço de trabalho ou feche a sessão atual antes de forçar a remoção.',
  'sidebar.removeWorkspaceInProgress':
    'Outro cliente já está removendo este espaço de trabalho. Atualize após o término dessa operação.',
  'sidebar.removeWorkspaceError': 'Falha ao remover o espaço de trabalho',
  'sidebar.removeWorkspaceSessions': (v) => `Sessões: ${v?.count ?? 0}`,
  'sidebar.removeWorkspacePrompts': (v) => `Prompts ativos: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceStarts': (v) =>
    `Inícios de sessão pendentes: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceConnections': (v) => `Conexões ACP: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceMemoryTasks': (v) =>
    `Tarefas de memória: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceWorkers': (v) =>
    `Trabalhadores do canal: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceVoiceSessions': (v) =>
    `Sessões de voz: ${v?.count ?? 0}`,
  'sidebar.noSessions': 'Nenhuma sessão.',
  'sidebar.untitledSession': 'Sessão sem título',
  'user.sentFrom': (v) => `De ${v?.workspace ?? ''} · ${v?.session ?? ''}`,
  'user.sentTo': (v) => `Para ${v?.workspace ?? ''} · ${v?.session ?? ''}`,
  'user.sentFromParent': (v) => `Sessão pai · ${v?.session ?? ''}`,
  'user.sentFromParentWorkspace': (v) =>
    `Sessão pai · ${v?.workspace ?? ''} · ${v?.session ?? ''}`,
  'user.sentFromByPerson': 'Enviado por uma pessoa',
  'sidebar.projectFallback': 'Espaço de trabalho',
  'sidebar.sessionsOverview': 'Visão geral da sessão',
  'sidebar.splitView': 'Visualização dividida',
  'sidebar.addToSplitView': 'Adicionar à visualização dividida',
  'sidebar.splitAtCapacity': (v) =>
    `A visualização dividida já mostra ${v?.max ?? 6} sessões — feche um painel para adicionar outra`,
  'sidebar.splitAlreadyOpen':
    'Esta sessão já está aberta na Visualização dividida',
  'sidebar.splitCurrentDisabled':
    'A sessão atual não pode ser adicionada enquanto a Visualização dividida estiver fechada',
  'sidebar.settings': 'Configurações',
  'update.button': 'Atualizar',
  'update.restarting': 'Reiniciando…',
  'update.readyTitle': (v) => `Atualize para v${v?.version} e reinicie`,
  'update.manualTitle': (v) => `Atualize para v${v?.version} (manual)`,
  'update.manualHint':
    'Esta instalação não pode ser atualizada pelo Web Shell. Orientação de atualização:',
  'update.failed':
    'A atualização não pôde ser concluída. Verifique a conexão do serviço e tente novamente.',
  'sidebar.daemonStatus': 'Status do Daemon',
  'sidebar.scheduledTasks': 'Tarefas Agendadas',
  'sidebar.workflows': 'Fluxos de Trabalho',
  'sidebar.goals': 'Metas',
  'sidebar.prWatches': 'Monitoramento PR',
  'sidebar.themeLight': 'Alternar para tema claro',
  'sidebar.themeDark': 'Alternar para tema escuro',
  'sidebar.collapse': 'Recolher',
  'sidebar.expand': 'Expandir',
  'sidebar.showAllSessions': 'Mostrar todos',
  'sidebar.showMoreSessions': (v) => `Mostrar mais ${v?.['count'] ?? 0}`,
  'sidebar.subSessions': (v) =>
    pluralPt(v?.['count'], 'sessão secundária', 'sessões secundárias'),
  'sidebar.parentSession': 'Sessão pai',
  'sidebar.parentSessionNamed': (v) => `Pai: ${v?.['name'] ?? ''}`,
  'sidebar.subSessionStatusError': 'Erro',
  'sidebar.collapseProject': 'Desfazer colapsar espaço de trabalho',
  'sidebar.expandProject': 'Expandar espaço de trabalho',
  'sidebar.search': 'Buscar sessões',
  'sidebar.searchPlaceholder': 'Buscar sessões',
  'sidebar.searchResults': 'Sessões',
  'sidebar.searchLoading': 'Buscando sessões…',
  'sidebar.searchEmpty': 'Nenhuma sessão encontrada',
  'sidebar.searchEmptyHint':
    'Tente um título diferente ou uma frase de uma conversa.',
  'sidebar.searchRecentEmpty': 'Suas sessões recentes aparecerão aqui.',
  'sidebar.searchPartialFailure':
    'Algumas sessões não puderam ser pesquisadas.',
  'sidebar.searchStageMetadata': 'Títulos, branches e PRs correspondentes',
  'sidebar.searchStageContent': 'Buscando conversas',
  'sidebar.searchWorkspaceProgress': (v) =>
    `${v?.['completed'] ?? 0}/${v?.['total'] ?? 0} espaços de trabalho`,
  'sidebar.searchFileProgress': (v) =>
    `${v?.['scanned'] ?? 0}/${v?.['total'] ?? 0} arquivos`,
  'sidebar.searchStop': 'Parar',
  'sidebar.searchStopped': 'A pesquisa foi interrompida.',
  'sidebar.searchTimedOut':
    'As buscas em alguns espaços de trabalho excederam o tempo limite; por isso, os resultados estão incompletos.',
  'sidebar.searchTruncated':
    'Somente as 200 sessões mais recentes por espaço de trabalho são pesquisadas.',
  'sidebar.searchScopeAll': 'Todos os espaços de trabalho',
  'sidebar.searchScopeCurrent': 'Espaço de trabalho atual',
  'sidebar.searchNavigate': 'Navegar',
  'sidebar.searchOpen': 'Abrir',
  'sidebar.rename': 'Renomear',
  'sidebar.branch': 'Criar conversa ramificada',
  'sidebar.export': 'Exportar registro de conversa',
  'sidebar.exportFailed': 'Falha ao exportar sessão',
  'sidebar.delete': 'Excluir',
  'sidebar.archive': 'Arquivar',
  'sidebar.unarchive': 'Restaurar',
  'sidebar.moreActions': 'Mais ações',
  'sidebar.archiveCurrentDisabled': 'A sessão atual não pode ser arquivada',
  'sidebar.archiveRunningDisabled':
    'Uma sessão em execução não pode ser arquivada; o arquivamento interromperia seu trabalho',
  'sidebar.deleteRunningDisabled':
    'Uma sessão com trabalho em segundo plano não pode ser excluída; a exclusão a interromperia',
  'sidebar.archivedTitle': 'Arquivado',
  'sidebar.standaloneLoadFailed': 'Falha ao carregar conversas recentes',
  'sidebar.standaloneActionFailed': 'Ação na conversa falhou',
  'sidebar.standaloneDeleteConfirm':
    'Excluir esta conversa e seus arquivos privados?',
  'sidebar.standaloneCleanupPending':
    'A conversa foi excluída. A limpeza dos arquivos privados será concluída automaticamente.',
  'sidebar.archivedEmpty': 'Nenhuma sessão arquivada.',
  'sidebar.archiveFailed': 'Falha ao arquivar sessão',
  'sidebar.unarchiveFailed': 'Falha ao restaurar sessão',
  'sidebar.loadFailed':
    'Falhou ao carregar as conversas. Clique para tentar novamente.',
  'sidebar.renameFailed': 'Falhou ao renomear a conversa.',
  'sidebar.renameAiSuggest': 'Gerar título com IA',
  'sidebar.renameAiSuggesting': 'Gerando título…',
  'sidebar.renameAiSuggestEmpty':
    'Não há conversas suficientes para gerar um título.',
  'sidebar.renameAiSuggestTooLarge':
    'A conversa é muito grande para gerar um título.',
  'sidebar.renameAiSuggestNoModel':
    'Nenhum modelo rápido está disponível. Configure um nas configurações de modelo e tente novamente.',
  'sidebar.renameAiSuggestRateLimited':
    'O modelo rápido está limitado por taxa ou sem quota. Tente novamente mais tarde ou escolha outro modelo rápido nas configurações de modelo.',
  'sidebar.renameAiSuggestAuthError':
    'O modelo rápido rejeitou a autenticação. Verifique a chave de API dele ou escolha outro modelo rápido nas configurações do modelo.',
  'sidebar.renameAiSuggestNetworkError':
    'Não foi possível acessar o endpoint do modelo rápido. Verifique a rede ou o endpoint e tente novamente.',
  'sidebar.renameAiSuggestTimeout':
    'O modelo rápido expirou o tempo limite. Tente novamente ou escolha outro modelo rápido nas configurações do modelo.',
  'sidebar.renameAiSuggestInvalidResponse':
    'O modelo rápido retornou uma resposta inutilizável. Tente novamente ou escolha outro modelo rápido nas configurações do modelo.',
  'sidebar.renameAiSuggestFailed': 'Falha ao gerar título',
  'sidebar.deleteFailed': 'Falha ao excluir sessão',
  'sidebar.newSessionFailed': 'Falha ao criar uma nova sessão',
  'sidebar.switchFailed': 'Falha ao alternar sessão',
  'sidebar.currentDeleteDisabled':
    'A sessão atual está em execução e não pode ser excluída',
  'sidebar.currentStandaloneDeleteDisabled':
    'Abra outra conversa primeiro para excluir a sessão atual sem espaço de trabalho',
  'sidebar.deleteConfirmDescription': (v) =>
    `Excluir "${v?.['name'] ?? ''}"? Isso não pode ser desfeito.`,
  'sidebar.deleteConfirmWorktreeHint':
    'Worktrees gerenciadas são removidas automaticamente quando limpas; worktrees com alterações ainda não incluídas em um commit permanecem no disco.',
  'sidebar.deleteConfirmIncludeChildren': (v) => {
    const n = Number(v?.count ?? 0);
    const count = `${n}${v?.atLeast ? '+' : ''}`;
    const noun = n === 1 && !v?.atLeast ? 'sub-session' : 'sub-sessions';
    return `Também excluir ${count} ${noun}`;
  },
  'sidebar.bulkDeleteConfirmIncludeChildren': (v) => {
    const n = Number(v?.count ?? 0);
    const count = `${n}${v?.atLeast ? '+' : ''}`;
    const noun = n === 1 && !v?.atLeast ? 'sub-session' : 'sub-sessions';
    return `Também excluir ${count} não selecionado ${noun}`;
  },
  'sidebar.deleteConfirmIncludeChildrenUnknown':
    'Também excluir sub-sessões (descoberta incompleta)',
  'sidebar.deleteConfirmActiveChildrenWarning': (v) => {
    const n = Number(v?.count ?? 0);
    const count = `${n}${v?.atLeast ? '+' : ''}`;
    const single = n === 1 && !v?.atLeast;
    return `${count} ${single ? 'sub-sessão é' : 'sub-sessões são'} ainda ativo. Excluir esta sessão permite que ${single ? 'elas' : 'elas'} continue rodando, mas os resultados não poderão ser devolvidos.`;
  },
  'sidebar.deleteConfirmProtectedChildrenSkipped': (v) => {
    const n = Number(v?.count ?? 0);
    const count = `${n}${v?.atLeast ? '+' : ''}`;
    const noun = n === 1 && !v?.atLeast ? 'sub-session' : 'sub-sessions';
    return `${count} ativo ou protegido, ${noun} será pulado.`;
  },
  'sidebar.deleteConfirmIncludesCurrentChildHint':
    'Inclui a sessão atualmente aberta nesta aba, que será fechada após a exclusão.',
  'sidebar.deleteChildrenSkippedNotice': (v) => {
    const n = Number(v?.count ?? 0);
    return `Sessão pai excluída; pulados ${n} ativo ou protegido ${n === 1 ? 'sub-sessão' : 'sub-sessões'}.`;
  },
  'sidebar.clients': (v) => `${v?.count ?? 0} cliente(s)`,
  'sidebar.running': 'Em execução',
  'retryStatus.compact': (v) => {
    const reason = v?.['reason'];
    return `Retentando (${v?.attempt ?? 0}/${v?.maxRetries ?? 0}${reason ? ` · ${reason}` : ''})`;
  },
  'sidebar.activeWork': 'Atividade no espaço de trabalho',
  'sidebar.activityUnknown': 'Atividade em segundo plano desconhecida',
  'sidebar.waitingForApproval': 'Aguardando aprovação',
  'sidebar.waitingForApprovalShort': 'Aprovação',
  'sidebar.sessionPr': (v) => `Pull Request #${v?.number ?? ''}`,
  'sidebar.sessionPrMultiple': (v) =>
    `Pull Request #${v?.number ?? ''} (${v?.count ?? 0} no total)`,
  'sidebar.sessionPrOpenExternal': (v) =>
    `Abrir pull request #${v?.number ?? ''} no GitHub`,
  'sidebar.sessionGoal': (v) =>
    `Objetivo: ${v?.status ?? ''} — ${v?.objective ?? ''}`,
  'sidebar.sessionPrStateMerged': 'Fundido',
  'sidebar.sessionPrStateClosed': 'Fechado',
  'sidebar.sessionIssue': (v) => `Issue #${v?.number ?? ''}`,
  'sidebar.sessionIssueStateCompleted': 'Concluído',
  'sidebar.sessionIssueStateNotPlanned': 'Não planejado',
  'sidebar.userInputNeeded': 'Entrada do usuário necessária',
  'sidebar.userInputNeededShort': 'Entrada',
  'sidebar.continuationNeeded': 'Execução continuada necessária',
  'sidebar.continuationNeededShort': 'Continuar',
  'sidebar.completedUnread': 'Concluído',
  'sidebar.pin': 'Fixar',
  'sidebar.selectSessions': 'Selecionar sessões',
  'sidebar.exitSelection': 'Sair da seleção',
  'sidebar.selectedSessions': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'sessão' : 'sessões'} selecionadas`,
  'sidebar.selectAll': 'Selecionar tudo',
  'sidebar.deselectAll': 'Desselecionar tudo',
  'sidebar.selectAllInWorkspace': (v) =>
    `Selecionar todas as sessões visíveis em ${v?.['name'] ?? ''}`,
  'sidebar.deselectAllInWorkspace': (v) =>
    `Desselecionar todas as sessões visíveis em ${v?.['name'] ?? ''}`,
  'sidebar.bulkDeleteConfirmTitle': (v) =>
    v?.count === 1 ? 'Excluir 1 sessão?' : `Excluir ${v?.count ?? 0} sessões?`,
  'sidebar.bulkDeleteConfirmDescription': (v) =>
    v?.count === 1
      ? 'A sessão selecionada e seu histórico de conversa serão permanentemente excluídos. Isso não pode ser desfeito.'
      : `${v?.count ?? 0} sessões selecionadas e seus históricos de conversa serão permanentemente excluídos. Isso não pode ser desfeito.`,
  'sidebar.bulkDeleteIncludesCurrent':
    'Inclui a conversa atual, que será fechada após a exclusão.',
  'sidebar.deleteUnavailable': 'Não é possível excluir',
  'sidebar.deleteSkipped': 'Pulado',
  'sidebar.deleteNotDirect': 'Não selecionado para exclusão direta',
  'sidebar.deleteCascadeNote':
    'Subsessões neste grupo ainda podem ser excluídas junto com o pai se estiverem inativas na confirmação.',
  'sidebar.bulkDeleteSkippedNote': (v) =>
    v?.count === 1
      ? '1 sessão selecionada está em execução ou não pode ser excluída e será pulada.'
      : `${v?.count ?? 0} sessões selecionadas estão em execução ou não podem ser excluídas e serão puladas.`,
  'sidebar.unpin': 'Desancorar',
  'sidebar.sessionGroup': 'Grupo',
  'sidebar.moveToWorkspace': 'Mover para o espaço de trabalho…',
  'sidebar.moveToWorkspaceHint':
    'A conversa continua no espaço de trabalho escolhido e executa suas ferramentas lá. Ela deixa os grupos deste espaço de trabalho.',
  'sidebar.moveToWorkspaceWorktreeHint':
    'As sessões da worktree movem seu ramo e alterações locais quando ambos os espaços de trabalho compartilham o mesmo repositório Git; entre repositórios diferentes, apenas a conversa é movida e qualquer worktree de origem suja permanece intacta.',
  'sidebar.moveToWorkspaceSearchPlaceholder': 'Filtrar espaços de trabalho…',
  'sidebar.moveToWorkspaceNoMatches':
    'Nenhum espaço de trabalho correspondente encontrado.',
  'sidebar.moveToWorkspaceBulkTitle': (v) =>
    v?.count === 1
      ? 'Mover 1 sessão para o espaço de trabalho…'
      : `Mover ${v?.count ?? 0} sessões para o espaço de trabalho…`,
  'sidebar.moveToWorkspaceBulkSkippedNote': (v) =>
    v?.count === 1
      ? '1 sessão selecionada está em execução ou não pode ser movida e será pulada.'
      : `${v?.count ?? 0} sessões selecionadas estão em execução ou não podem ser movidas e serão puladas.`,
  'sidebar.moveToWorkspaceBulkPartialFailed': (v) =>
    `Moveram ${v?.moved ?? 0} sessão(ões); ${v?.failed ?? 0} não pôde(m) ser movida(s).`,
  'sidebar.moveToWorkspacePreservedWorktree': (v) =>
    `A árvore de trabalho de origem foi mantida em ${v?.path ?? ''}.`,
  'sidebar.moveToWorkspaceMigratedPreservedWorktree': (v) =>
    `Moveram o ramo e as alterações locais para a nova árvore de trabalho; a árvore de trabalho de origem foi mantida em ${v?.path ?? ''}.`,
  'sidebar.bulkMove': 'Mover',
  'sessionsOverview.bulkMoveHint': (v) =>
    v?.count === 1
      ? 'Mover 1 sessão selecionada para outro espaço de trabalho'
      : `Mover ${v?.count ?? 0} sessão(ões) selecionada(s) para outro espaço de trabalho`,
  'sidebar.moveToWorkspaceFailed': 'Não foi possível mover a sessão',
  'sidebar.moveRunningDisabled': 'Espere a sessão terminar antes de movê-la',
  'sidebar.groupFilter': 'Grupo de sessões',
  'sidebar.groupAll': 'Todos',
  'sidebar.groupPinned': 'Fixado',
  'sidebar.groupUngrouped': 'Sem grupo',
  'sidebar.groupRecent': 'Recentes',
  'sidebar.groupCreate': 'Criar grupo',
  'sidebar.groupRename': 'Renomear grupo',
  'sidebar.groupDelete': 'Excluir grupo',
  'sidebar.groupColor': 'Cor do grupo',
  'sidebar.groupNamePrompt': 'Nome do grupo',
  'sidebar.groupDeleteConfirm': (v) => `Excluir grupo "${v?.['name'] ?? ''}"?`,
  'sidebar.groupsLoadFailed': 'Falha ao carregar grupos de sessão',
  'sidebar.groupCreateFailed': 'Falha ao criar grupo',
  'sidebar.groupAssignFailedAfterCreate':
    'Grupo criado, mas falha ao mover a sessão para ele',
  'sidebar.groupUpdateFailed': 'Falha ao atualizar grupo',
  'sidebar.groupDeleteFailed': 'Falha ao excluir grupo',
  'sidebar.organizationFailed': 'Falha ao atualizar organização da sessão',
  'sidebar.groupColor.red': 'Vermelho',
  'sidebar.groupColor.orange': 'Laranja',
  'sidebar.groupColor.yellow': 'Amarelo',
  'sidebar.groupColor.green': 'Verde',
  'sidebar.groupColor.blue': 'Azul',
  'sidebar.groupColor.purple': 'Roxo',
  'sidebar.groupColor.custom': 'Personalizado…',
  'sidebar.groupColor.picker': 'Escolha uma cor de grupo personalizada',
  'sidebar.groupColor.hex': 'Cor hexadecimal',
  'sidebar.groupColor.invalid':
    'Insira uma cor hexadecimal de seis dígitos, como #416ef5.',
  'quickKeys.retry': 'Tentar novamente',
  'error.unsupportedTheme':
    'Tema não suportado. Use /theme claro ou /theme escuro.',
  'queue.delete': 'Excluir',
  'queue.edit': 'Editar',
  'queue.insert': 'Inserir',
  'queue.cleared': 'Fila limpa.',
  'queue.deleteTip': 'Remover da fila',
  'queue.editTip': 'Remover da fila e editar novamente',
  'queue.shellEdit': 'Editar comando de shell',
  'queue.shellEditTip': 'Remover da fila e preencher na entrada',
  'queue.shellDelete': 'Remover comando de shell',
  'queue.shellDeleteTip': 'Remover este comando de shell agendado',
  'shellHistory.quickLabel': 'Comandos do shell recentes',
  'shellHistory.quickHint': 'Clique para preencher o campo de edição',
  'queue.submitting': 'Enviando...',
  'queue.midTurnQueued': 'Fila de espera...',
  'queue.serverQueued': 'Fila de espera no servidor...',
  'queue.editing': 'Editando...',
  'queue.inserting': 'Inserindo...',
  'queue.removing': 'Atualizando...',
  'queue.submittingDisabled': 'Enviando mensagem na fila...',
  'queue.summaryEditDisabled':
    'Este resumo da fila restaurado não pode recuperar seus anexos originais.',
  'queue.admissionUnknown':
    'A entrega é incerta. Verifique a sessão antes de tentar novamente.',
  'queue.commandBlocked':
    'Comandos de barra não podem ser enfileirados enquanto uma rodada está em andamento.',
  'queue.commandGoalBlocked':
    'Comandos de barra estão indisponíveis enquanto um Objetivo possui a sessão ou seu estado está carregando.',
  'queue.shellQueued':
    'Comando de shell enfileirado — ele será executado após a rodada atual terminar.',
  'queue.shellDropped': (v) => {
    const count = v?.count ?? 0;
    return count === 1
      ? '1 comando de shell enfileirado não será executado.'
      : `${count} comandos de shell enfileirados não serão executados.`;
  },
  'queue.queueFailed': 'Falha ao enfileirar mensagem',
  'queue.attachmentCleanupFailed': 'Falha ao descartar anexos enviados',
  'queue.deleteFailed': 'Falha ao mover mensagem fora da fila',
  'queue.editFailed': 'Falha ao editar mensagem enfileirada',
  'queue.insertFailed': 'Falha ao inserir mensagem enfileirada',
  'queue.insertTip': 'Inserir na atual rodada',
  'queue.insertCommandDisabled':
    'Comandos não podem ser inseridos no meio da rodada',
  'queue.sendNow': 'Enviar agora',
  'queue.sendingNow': 'Enviando...',
  'queue.sendNowPending':
    'Enviado agora conforme solicitado — aguardando a etapa atual antes de entregar.',
  'queue.sendAll': 'Enviar todos agora',
  'queue.thisTurn': 'Esta vez',
  'queue.midTurnCount': (v) => `${v?.count} aguardando nesta vez`,
  'queue.sendNowTip':
    'Enviar mensagens aguardadas agora. Pode interromper a resposta atual ou as ferramentas. Comandos de shell elegíveis continuam no segundo plano.',
  'queue.sendNowFailed': 'Falha ao enviar mensagens aguardadas agora',
  'queue.dragToReorder': 'Arrastar para reordenar',
  'queue.reorderFailed': 'Falha ao reordenar mensagens aguardadas',
  'queue.footer':
    'Pressione ↑ para editar a mensagem aguardada mais recente · Esc para limpar a fila',
  'queue.imageCount': (v) => `(+${v?.count ?? 0} imagens)`,
  'queue.fileCount': (v) => `(+${v?.count ?? 0} arquivos)`,
  'queue.more': (v) => `... (+${v?.count ?? 0} mais)`,
  'help.builtIn': 'Comandos integrados',
  'help.commandCount': (v) => `${v?.count ?? 0} comandos`,
  'help.commandMeta.builtIn': 'integrado',
  'help.commandMeta.custom': 'personalizado',
  'help.commandMeta.subcommands': (v) => `${v?.count ?? 0} subcomandos`,
  'help.commandsIntro': 'Navegue pelos comandos integrados:',
  'help.customGroup': 'Personalizados, habilidades, plugins, MCP',
  'help.customIntro':
    'Navegue pelos comandos personalizados, de habilidades, de plugins e MCP:',
  'help.empty': 'Nenhum comando está disponível no momento.',
  'help.emptyCustom':
    'Nenhum comando personalizado está disponível no momento.',
  'help.footer':
    'Tab/Shift+Tab para alternar abas · ↑/↓ ou PgUp/PgDn para rolar · Esc para fechar',
  'help.intro':
    'O Qwen Code entende seu código-fonte, faz edições com sua permissão e executa comandos diretamente do seu terminal.',
  'help.section.shortcuts': 'Atalhos',
  'help.search': 'Comandos de busca',
  'help.shortcut.addContext': 'Adicione arquivos ou pastas como contexto',
  'help.shortcut.altWords': 'Navegue entre palavras',
  'help.shortcut.clear': 'Limpe a tela',
  'help.shortcut.commandMenu': 'Abra o menu de comandos',
  'help.shortcut.completion':
    'Aceite a conclusão ou alterne entre as abas de ajuda',
  'help.shortcut.history': 'Alterne o histórico de comandos ou role listas',
  'help.shortcut.searchHistory': 'Busque no histórico de comandos',
  'help.shortcut.newline': 'Inserir uma quebra de linha',
  'help.shortcut.pasteImages': 'Colar imagens',
  'help.shortcut.shell': 'Executar comandos do shell',
  'help.shortcut.togglePanel': 'Alternar este painel',
  'help.shortcut.retry': 'Tentar novamente o último pedido',
  'retry.hint':
    'Pressione Ctrl+Y para tentar novamente ou clique para tentar novamente',
  'retry.none': 'Nenhum pedido falhado para tentar novamente.',
  'system.taskNotification': 'Notificação de tarefa',
  'background.result': 'Resultado do segundo plano',
  'background.agent': 'Agente do segundo plano',
  'background.running': 'Tarefas do segundo plano em execução',
  'background.task': 'Tarefa do segundo plano',
  'background.peer': 'Mensagem de outra sessão',
  'background.details': 'Ver detalhes',
  'background.processing': (v) => `Processando ${v?.label ?? ''} resultados`,
  'background.peerFrom': (v) => `De outra sessão (${v?.who ?? ''})`,
  'background.peerController': (v) => `Controlador (${v?.who ?? ''})`,
  'background.peerProcess': (v) => `Processo (${v?.who ?? ''})`,
  'background.source': 'Fonte',
  'background.pending': 'Aguardando processamento',
  'background.pendingCompact': 'Pendente',
  'background.rounds.shell': (v) =>
    `Ciclos do shell de fundo (${v?.count ?? 0})`,
  'background.rounds.monitor': (v) => `Ciclos do monitor (${v?.count ?? 0})`,
  'background.rounds.agent': (v) =>
    `Ciclos do agente de fundo (${v?.count ?? 0})`,
  'background.rounds.workflow': (v) =>
    `${v?.count ?? 0} fluxo de trabalho do segundo plano`,
  'background.rounds.generic': (v) =>
    `${v?.count ?? 0} rodadas do segundo plano`,
  'background.rounds.expand': 'Expandir rodadas do segundo plano',
  'background.rounds.collapse': 'Colapsar rodadas do segundo plano',
  'system.taskCompleted': 'Tarefa do segundo plano concluída',
  'system.taskFailed': 'Tarefa do segundo plano falhou',
  'system.taskCancelled': 'Tarefa do segundo plano cancelada',
  'notification.shell.completed': (v) =>
    `Concluído o shell do segundo plano "${v?.command ?? ''}".`,
  'notification.shell.failed': (v) =>
    `O shell de segundo plano "${v?.command ?? ''}" falhou.`,
  'notification.shell.cancelled': (v) =>
    `O shell de segundo plano "${v?.command ?? ''}" foi cancelado.`,
  'notification.monitor.completed': (v) =>
    `Monitor "${v?.description ?? ''}" concluído. (${v?.events ?? 0} evento${
      v?.droppedLines
        ? `, ${v.droppedLines} linhas descartadas devido à limitação de taxa`
        : ''
    })`,
  'notification.monitor.failed': (v) =>
    `Monitor "${v?.description ?? ''}" falhou. (${v?.events ?? 0} evento${
      v?.droppedLines
        ? `, ${v.droppedLines} linhas descartadas devido à limitação de taxa`
        : ''
    })`,
  'notification.monitor.cancelled': (v) =>
    `Monitor "${v?.description ?? ''}" foi cancelado. (${v?.events ?? 0} evento${
      v?.droppedLines
        ? `, ${v.droppedLines} linhas descartadas devido à limitação de taxa`
        : ''
    })`,
  'notification.agent.completed': (v) =>
    `Agente de segundo plano "${v?.description ?? ''}" concluído.`,
  'notification.agent.failed': (v) =>
    `Agente de segundo plano "${v?.description ?? ''}" falhou.`,
  'notification.agent.cancelled': (v) =>
    `Agente de segundo plano "${v?.description ?? ''}" foi cancelado.`,
  'branch.failed': 'Falha ao criar ramificação de sessão.',
  'branch.openFailed': 'A ramificação foi criada. Abra-a na lista de sessões.',
  'branch.stale':
    'Esta resposta não está mais no caminho de histórico ativo. O transcript foi atualizado.',
  'branch.staleRefreshFailed':
    'Esta resposta não está mais no caminho de histórico ativo, e o transcript não pôde ser atualizado. Tente novamente.',
  'branch.staleUnsupported':
    'Esta resposta não está mais no caminho de histórico ativo. Ramificar a partir deste ponto não é suportado pela sessão atual.',
  'branch.success': (v) =>
    `Sessão copiada. Novo nome da sessão: "${v?.['name'] ?? ''}". Alterado para a nova sessão.`,
  'branch.dialog.title': 'Sessão de ramificação',
  'branch.dialog.current.title': 'Espaço de trabalho atual',
  'branch.dialog.current.description':
    'Copie a conversa e continue usando o checkout atual.',
  'branch.dialog.worktree.title': 'Nova worktree',
  'branch.dialog.worktree.description':
    'Crie um checkout isolado a partir do HEAD atual do Git. Os arquivos não são restaurados para o estado desta resposta.',
  'branch.dialog.cancel': 'Cancelar',
  'branch.dialog.confirm': 'Ramificação',
  'branch.dialog.creating': 'Criando…',
  'branch.worktreeActivationFailed':
    'A sessão ramificada foi criada, mas sua worktree não pôde ser aberta automaticamente. Reabra-a na lista de sessões.',
  'fork.empty': 'Informe uma diretriz. Uso: /fork <diretriz>.',
  'fork.failed': (v) => `Falha ao iniciar o fork: ${v?.reason ?? ''}`,
  'fork.notStarted': 'O agente de segundo plano não foi iniciado.',
  'fork.started': (v) =>
    `Agente de segundo plano iniciado: "${v?.['name'] ?? ''}". Acompanhe nas tarefas de segundo plano.`,
  'command.hidden': 'Este comando não está disponível.',
  'help.shortcut.approvals': 'Ciclar modos de aprovação',
  'help.shortcut.cancel': 'Fechar diálogos ou cancelar a operação',
  'bug.failed':
    'Falha ao carregar informações do sistema para o relatório de bugs.',
  'bug.popupBlocked': 'Bloqueado — permita notificações e tente novamente.',
  'bug.submitted': 'Relatório de bug aberto em uma nova aba.',
  'clear.blocked':
    'Não é possível limpar durante a transmissão — cancele primeiro (Esc).',
  'error.unknown': 'Erro desconhecido',
  'error.modelStreamInterrupted':
    'A transmissão da resposta do modelo foi interrompida. Tente novamente.',
  'error.loopDetected':
    'O modelo ficou preso ao usar ferramentas ou atingiu um limite de segurança, então esta rodada foi interrompida. Sua sessão ainda está aberta—tente uma instrução mais específica para continuar.',
  'error.loopDetected.explicitCap': (vars) =>
    `Esta rodada atingiu o limite de ${vars?.limit} chamadas de ferramenta definido por model.maxToolCallsPerTurn, então foi encerrada. Sua sessão ainda está aberta—aumente o limite nas configurações, ou envie uma nova instrução para continuar.`,
  'error.loopDetected.providerDuplicateId':
    'O serviço do modelo enviou uma chamada de ferramenta que já havia sido executada, então esta rodada foi encerrada em vez de executá-la novamente. Sua sessão ainda está aberta—envie uma nova mensagem para continuar.',
  'shell.command': 'Comando de Shell',
  'managed.shell.unavailable':
    'Comandos de shell não estão disponíveis para esta sessão.',
  'managed.shell.idle':
    'Espere até que esta sessão fique inativa antes de executar um comando de shell.',
  'managed.shell.textOnly': 'Digite um comando sem anexos.',
  'shell.result.timedOut': 'Tempo esgotado',
  'shell.result.notices': 'Notificações',
  'shell.result.truncated': 'Prévia do resultado truncada',
  'shell.result.outputFiles': 'Arquivos de saída',
  'shell.result.output': 'Saída',
  'shell.result.command': 'Comando',
  'shell.result.copy': 'Copiar comando',
  'shell.result.details': 'Detalhes da execução',
  'shell.result.directory': 'Diretório',
  'shell.result.timeout': 'Tempo limite',
  'shell.result.timeoutMs': (v) => `${v?.milliseconds} ms`,
  'shell.result.defaultTimeout': 'Usar padrão',
  'shell.result.exitCode': 'Código de saída',
  'shell.result.signal': 'Sinal',
  'shell.result.pending': 'Pendente',
  'shell.result.elapsed': 'Decorrido',
  'shell.result.lines': 'Linhas de saída',
  'shell.result.bytes': 'Bytes de saída',
  'shell.result.running': 'Em execução',
  'shell.result.completed': 'Concluído',
  'shell.result.success': 'Concluído com sucesso',
  'shell.result.cancelled': 'Cancelado',
  'shell.result.waiting': 'Aguardando saída…',
  'shell.result.empty': 'Sem saída',
  'shell.result.unavailable':
    'A saída não está disponível para esta chamada de ferramenta.',
  'shell.result.exited': (v) => `Saiu com o código ${v?.code}`,
  'shell.card.aborted': 'Abandonado',
  'shell.card.timedOut': 'Excedido o tempo',
  'shell.card.failed': 'Falhou',
  'shell.card.exitCode': (v) => `sair ${v?.code}`,
  'shell.card.rerun': 'Executar novamente',
  'shell.card.edit': 'Editar comando',
  'shell.card.stop': 'Parar',
  'shell.card.openTerminal': 'Abrir no terminal',
  'shell.card.expand': 'Mostrar tudo',
  'shell.card.collapse': 'Mostrar menos',
  'shell.card.copyOutput': 'Copiar saída',
  'turnCalls.open': 'Ver chamadas de ferramenta',
  'turnCalls.title': 'Chamadas de ferramenta',
  'turnCalls.count': (v) => `${v?.count ?? 0} chamadas de ferramenta`,
  'turnCalls.tool': 'Chamada de ferramenta',
  'turnCalls.elapsed': (v) => `Tempo decorrido: ${v?.duration ?? ''}`,
  'turnCalls.startedAt': (v) => `Horário de início: ${v?.time ?? ''}`,
  'turnCalls.endedAt': (v) => `Horário de término: ${v?.time ?? ''}`,
  'turnCalls.empty':
    'Nenhum registro de chamada de ferramenta para esta rodada',
  'turnCalls.arguments': 'Argumentos',
  'turnCalls.result': 'Resultado',
  'turnCalls.other': 'Outros',
  'turnCalls.completed': 'Concluído',
  'turnCalls.unknown': 'Status desconhecido',
  'turnCalls.loading': 'Carregando os registros de ligação desta rodada…',
  'turnCalls.loadError':
    'Não foi possível carregar todos os registros de ligação desta rodada.',
  'turnCalls.indexError': 'Não foi possível atualizar a lista de prompts.',
  'turnCalls.unresolved':
    'Não foi possível localizar este prompt no histórico da sessão. Tente atualizar.',
  'turnCalls.running': 'Em execução',
  'turnCalls.pending': 'Pendente',
  'turnCalls.cancelled': 'Cancelado',
  'turnCalls.filter': 'Filtrar por tipo de ferramenta',
  'turnCalls.prompt': 'Comando',
  'turnCalls.refresh': 'Atualizar',
  'turnCalls.all': 'Todas as ferramentas',
  'help.subcommands': 'Subcomandos',
  'help.tab.commands': 'Comandos integrados',
  'help.tab.custom': 'Comandos personalizados',
  'help.tab.general': 'Atalhos',
  'help.title': 'Ajuda',
  'slash.category.custom': 'Comandos personalizados',
  'slash.category.skill': 'Comandos de habilidades',
  'slash.category.system': 'Comandos do sistema',
  'language.changed': (v) => `Idioma da UI alterado para ${v?.language ?? ''}`,
  'language.current': (v) => `Atualmente, idioma da UI: ${v?.language ?? ''}`,
  'language.invalid': `Idioma inválido. Disponíveis: ${WEB_SHELL_LANGUAGES.join(', ')}`,
  'language.options': 'Opções disponíveis:',
  'language.set': 'Definir idioma da UI',
  'language.outputBusy':
    'A língua de saída não pode ser alterada enquanto a sessão estiver ocupada. Tente novamente quando ela estiver ociosa.',
  'language.outputGoalBlocked':
    'A língua de saída não pode ser alterada enquanto um Goal possui esta sessão ou enquanto seu estado ainda está sendo carregado.',
  'language.refreshFailed':
    'Língua da interface salva, mas não pôde ser aplicada completamente.',
  'language.usage': `Uso: /language ui [${WEB_SHELL_LANGUAGES.join('|')}] [--project|--global] | output <língua>`,
  'localCommand.noSession':
    'Nenhuma sessão ativa ainda. Envie sua primeira mensagem antes de usar este comando.',
  'localCommand.diffNoWorkspace':
    'Nenhum espaço de trabalho disponível ainda para exibir alterações.',
  'localCommand.logNoWorkspace':
    'Nenhum espaço de trabalho disponível ainda para exibir histórico.',
  'localCommand.prsNoWorkspace':
    'Nenhum espaço de trabalho disponível ainda para exibir pull requests.',
  'localCommand.prsUnsupported':
    'Este daemon não suporta listar pull requests.',
  'prCommand.usage':
    'Uso: /pr [número | url | ~número | desvincular <número | url>]',
  'prCommand.noneBound': 'Nenhum PR vinculado a esta sessão.',
  'prCommand.boundList': (v) => `PRs vinculados: ${v?.list ?? ''}`,
  'prCommand.invalidRef':
    'Referência de PR inválida. Uso: /pr [número | url | ~número | desvincular <número | url>]',
  'prCommand.resolveFailed': (v) =>
    `Não foi possível resolver o PR #${v?.number ?? ''} via gh. Informe a URL completa do PR.`,
  'prCommand.ghUnavailable':
    'O GitHub CLI (gh) não está disponível ou expirou. Informe a URL completa do PR para vinculá-lo sem ele.',
  'prCommand.bound': (v) =>
    `PR #${v?.number ?? ''} vinculado a esta sessão: ${v?.url ?? ''}`,
  'prCommand.alreadyBound': (v) =>
    `O PR #${v?.number ?? ''} já está vinculado a esta sessão: ${v?.url ?? ''}`,
  'prCommand.bindFailed': (v) => `Falha ao vincular o PR #${v?.number ?? ''}.`,
  'prCommand.bindFailedWithMessage': (v) =>
    `Falha ao vincular o PR #${v?.number ?? ''}: ${v?.message ?? ''}`,
  'prCommand.unbound': (v) =>
    `PR #${v?.number ?? ''} não vinculado a esta sessão: ${v?.url ?? ''}`,
  'prCommand.notBound': (v) =>
    `O PR #${v?.number ?? ''} não está vinculado a esta sessão.`,
  'prCommand.urlMismatch': (v) =>
    `O PR #${v?.number ?? ''} está vinculado a uma URL diferente nesta sessão: ${v?.url ?? ''}`,
  'prCommand.unbindFailed': (v) =>
    `Falha ao desvincular o PR #${v?.number ?? ''}.`,
  'prCommand.unbindFailedWithMessage': (v) =>
    `Falha ao desvincular o PR #${v?.number ?? ''}: ${v?.message ?? ''}`,
  'prCommand.unbindUnsupported':
    'Este daemon não suporta desvincular solicitações de pull.',
  'prCommand.readFailed':
    'Não foi possível ler as vinculações de PR para esta sessão.',
  'prCommand.attachmentsUnsupported': 'Remova anexos antes de /pr.',
  'local.agents': 'Gerenciar subagentes',
  'local.bug': 'Enviar um relatório de erro',
  'local.compress': 'Comprimir o contexto em um resumo',
  'local.compressFast': 'Compressão de contexto rápida sem IA',
  'local.config':
    'Obter ou definir qualquer configuração pela chave de caminho com ponto',
  'local.diff':
    'Mostrar estatísticas de alterações da árvore de trabalho em relação ao HEAD',
  'local.log': 'Mostrar histórico de commits do espaço de trabalho',
  'local.prs':
    'Exibir pull requests abertos do GitHub para o espaço de trabalho',
  'local.directory': 'Gerenciar diretórios do espaço de trabalho',
  'local.docs': 'Abrir a documentação completa do Qwen Code',
  'local.doctor': 'Executar diagnósticos de instalação e ambiente',
  'local.dream':
    'Consolidar arquivos de tópicos de memória automática gerenciados',
  'local.effort': 'Definir esforço de raciocínio para modelos capazes',
  'local.export': 'Exportar o histórico da sessão atual para um arquivo',
  'local.forget':
    'Remover entradas correspondentes da memória automática gerenciada',
  'local.pr': 'Associar um pull request do GitHub a esta sessão',
  'local.hooks': 'Gerenciar hooks do Qwen Code',
  'local.importConfig': 'Importar servidores MCP de configurações do Claude',
  'local.init': 'Analisar o projeto e criar um arquivo QWEN.md',
  'local.insight':
    'Gerar insights de programação a partir do histórico de chat',
  'local.lsp': 'Exibir o status do servidor LSP',
  'local.remember': 'Salve uma memória durável no sistema de memória',
  'local.summary': 'Gere um arquivo de resumo do projeto',
  'local.workflows':
    'Liste execuções de fluxo de trabalho ou pause/retome cooperativamente uma execução em andamento',
  'skilldesc.autofixPr':
    'Acompanhe um pull request e corrija seu CI, revise feedback e conflitos',
  'skilldesc.batch': 'Execute operações em lote em muitos arquivos em paralelo',
  'skilldesc.dataviz': 'Crie diretrizes para gráficos e visualizações de dados',
  'skilldesc.extensionCreator':
    'Crie, teste e personalize extensões do Qwen Code',
  'skilldesc.goalDraft':
    'Transforme uma intenção vaga em um objetivo verificável /goal',
  'skilldesc.loop':
    'Execute um prompt em um agendamento ou em despertares no ritmo próprio',
  'skilldesc.qcHelper': 'Responda perguntas sobre o uso do Qwen Code',
  'skilldesc.review':
    'Revise o código alterado em busca de bugs, segurança e qualidade',
  'skilldesc.simplify':
    'Limpe alterações recentes para reutilização e simplicidade',
  'skilldesc.stuck': 'Diagnostique sessões do Qwen Code travadas ou lentas',
  'skilldesc.agentReproduceAlign':
    'Alinhe um recurso do Codex/Claude Code portado com o original',
  'skilldesc.agentReproduceFeature':
    'Reproduza um recurso existente do Codex/Claude Code',
  'skilldesc.autofix':
    'Revise e corrija alterações locais ou execute fluxos de Autofix do repositório',
  'skilldesc.bugfix':
    'Corrija um bug relatado em uma issue do GitHub, começando pela reprodução',
  'skilldesc.codegraph':
    'Analise o código-fonte por meio de índice de grafo e vetorial',
  'skilldesc.createIssue':
    'Redija e envie uma issue no GitHub a partir de uma ideia',
  'skilldesc.docsAuditAndRefresh':
    'Revise e atualize a documentação/ conforme o código-fonte',
  'skilldesc.docsUpdateFromDiff':
    'Atualize a documentação oficial a partir do diff local do git',
  'skilldesc.e2eTesting': 'Execute os testes de fim a fim da CLI Qwen Code',
  'skilldesc.featDev':
    'Fluxo de trabalho de fim a fim para um recurso não trivial',
  'skilldesc.memoryLeakDebug':
    'Diagnostique vazamentos de memória da CLI por meio de snapshots de heap',
  'skilldesc.preparePr':
    'Prepare um título e um corpo de PR do GitHub a partir do branch',
  'skilldesc.qwenCodeClaw':
    'Use o Qwen Code como agente de entendimento de código',
  'skilldesc.structuredDebugging':
    'Metodologia orientada por hipóteses para bugs difíceis',
  'skilldesc.terminalCapture':
    'Automatize testes de captura de tela da UI do terminal',
  'skilldesc.tmuxRealUserTesting':
    'Testes com usuário real usando tmux, salvando logs',
  'skilldesc.triage': 'Triagem e revisão de issues e PRs do Qwen Code',
  'local.approvalMode': 'Alterar modo de aprovação',
  'local.auth': 'Conectar um provedor de LLM',
  'auth.title': 'Conectar um provedor',
  'auth.connectModel': 'Conectar modelo',
  'auth.required': 'Conecte um modelo antes de enviar sua mensagem.',
  'auth.saved': 'Configuração do modelo salva.',
  'auth.step.group': 'Tipo',
  'auth.step.authorization': 'Autorização',
  'auth.step.provider': 'Fornecedor',
  'auth.step.protocol': 'Protocolo',
  'auth.step.api': 'API',
  'auth.step.baseUrl': 'URL da base',
  'auth.step.apiKey': 'Chave da API',
  'auth.step.models': 'IDs do modelo',
  'auth.step.advanced': 'Configurações avançadas',
  'auth.format': 'Formato da API',
  'auth.optionalAdvanced': 'Configurações avançadas (opcional)',
  'auth.reviewConfig': 'Revise a configuração',
  'auth.protocol.openai': 'Compatível com OpenAI',
  'auth.protocol.openaiDesc': 'Formato padrão da API OpenAI (mais comum)',
  'auth.protocol.anthropic': 'Compatível com Anthropic',
  'auth.protocol.anthropicDesc': 'Formato da API Messages do Anthropic',
  'auth.protocol.gemini': 'Compatível com Gemini',
  'auth.protocol.geminiDesc': 'Formato da API Gemini do Google',
  'auth.api.chatCompletions': 'Completar mensagens',
  'auth.api.responses': 'Respostas',
  'auth.apiKeyRequired': 'A chave da API não pode estar vazia.',
  'auth.baseUrlInvalid': 'Insira um URL válido HTTP ou HTTPS sem credenciais.',
  'auth.baseUrlPrompt': 'Insira o endpoint da API para este protocolo.',
  'auth.baseUrlRequired': 'A URL base não pode estar vazia.',
  'auth.documentation': 'Documentação',
  'auth.modelsRequired': 'Os IDs de modelo não podem estar vazios.',
  'auth.review': 'Revisar',
  'auth.reviewText':
    'Revise a conexão e as configurações do modelo antes de salvar.',
  'auth.save': 'Salvar',
  'auth.saving': 'Salvando...',
  'auth.termsTitle': 'Termos de Serviço e Aviso de Privacidade',
  'auth.continue': 'Continuar',
  'auth.modelsPrompt': (v) =>
    `Insira os IDs dos modelos separados por vírgulas. Exemplos: ${v?.modelIds ?? ''}`,
  'auth.advanced.prompt':
    'Opcional: configure configurações avançadas de geração.',
  'auth.advanced.thinking': 'Ativar raciocínio',
  'auth.advanced.thinkingDesc':
    'Ativar raciocínio estendido. Desmarque para usar o padrão do modelo.',
  'auth.advanced.modality': 'Habilitar modalidade',
  'auth.advanced.modalityDesc':
    'Habilita capacidades de entrada multimodal (imagem, vídeo, etc.).',
  'auth.advanced.modalityImage': 'Imagem',
  'auth.advanced.modalityVideo': 'Vídeo',
  'auth.advanced.modalityAudio': 'Áudio',
  'auth.advanced.modalityPdf': 'PDF',
  'auth.advanced.contextWindow': 'Janela de contexto',
  'auth.advanced.contextDesc':
    'Capacidade da janela de contexto em tokens. Deixe vazio para inferir o limite a partir do ID do modelo.',
  'auth.advanced.contextPlaceholder': 'Janela de contexto (opcional)',
  'auth.advanced.maxTokens': 'Número máximo de tokens de saída',
  'auth.advanced.maxTokensDesc':
    'Número máximo de tokens por resposta. Deixe vazio para inferir o limite a partir do ID do modelo.',
  'auth.advanced.tokenLimitInvalid': (v) =>
    `${v?.field ?? 'Limite de tokens'} deve ser um número inteiro entre 1 e 10.000.000.`,
  'auth.advanced.modalitiesRequired':
    'Selecione pelo menos um tipo de entrada ou desative a modalidade.',
  'auth.advanced.defaults': 'Usar padrões do modelo',
  'auth.apiKeySet': 'Definir (oculto)',
  'local.btw':
    'Faça uma pergunta rápida lateral sem afetar a conversa principal. Uso: /btw <sua pergunta>',
  'btw.empty': 'Por favor, forneça uma pergunta. Uso: /btw <sua pergunta>',
  'btw.side.empty':
    'Por favor, forneça uma pergunta. Uso: /btw side <sua pergunta>',
  'btw.emptyAnswer': 'Nenhuma resposta recebida.',
  'btw.failed': 'Falha ao responder à pergunta do btw',
  'btw.answering': '+ Respondendo...',
  'btw.shortcuts.pending': 'Pressione Escape, Ctrl+C ou Ctrl+D para cancelar',
  'btw.shortcuts.done': 'Pressione Espaço, Enter ou Escape para encerrar',
  'local.clear':
    'Inicie uma nova sessão com contexto vazio; a sessão anterior permanece no disco (pode ser retomada com /resume)',
  'local.context':
    'Exiba a quebra de uso da janela de contexto. Use "/context detail" para a quebra por item.',
  'local.copy': 'Copie a última saída ou trecho',
  'local.delete': 'Exclua uma sessão permanentemente',
  'local.release': 'Libere uma sessão ativa',
  'local.rewind': 'Volte para o início da conversa atual',
  'local.branch': 'Duplique a conversa atual em uma nova sessão',
  'local.fork': 'Inicie um agente em segundo plano a partir desta conversa',
  'local.help': 'Mostrar ajuda e comandos',
  'local.language': 'Alterar idioma da interface',
  'local.mcp': 'Gerenciar servidores MCP',
  'local.memory': 'Gerenciar memória',
  'local.model': 'Trocar de modelo ou definir modelo rápido',
  'local.new': 'Iniciar uma nova conversa',
  'local.plan': 'Ative o modo Plano',
  'local.goal':
    'Defina um objetivo e continue trabalhando até que ele seja alcançado',
  'local.recap': 'Gere um resumo da sessão',
  'recap.label': 'Resumo',
  'recap.title': 'Resumo da última rodada',
  'recap.lastTurn': 'Última rodada iniciada',
  'recap.dismiss': 'Ignorar resumo',
  'recap.regenerate': 'Gerar novo resumo',
  'recap.loading': 'Gerando resumo...',
  'recap.empty': 'Há pouco contexto de conversa para gerar um resumo ainda.',
  'recap.failed': 'Falha ao gerar resumo',
  'recap.unavailable': 'Nenhum resumo disponível.',
  'recap.goal': 'Objetivo (pedido)',
  'recap.done': 'Concluído',
  'recap.blocked': 'Bloqueios',
  'recap.next': 'Próximo passo',
  'recap.request': 'Exibir pedido',
  'recap.answer': 'Exibir resposta',
  'recap.draft': 'Rascunhar próximo passo',
  'recap.sourceMissing': 'Fonte indisponível mais. Execute /recap novamente.',
  'recap.draftBlocked':
    'Rascunho inalterado. Verifique a fonte e use uma caixa de mensagem vazia.',
  'rewind.action': 'Retroceder',
  'rewind.confirm': 'Confirmar retrocesso',
  'rewind.empty':
    'Nenhum snapshot de retrocesso está disponível para esta sessão.',
  'rewind.failed': (v) => `Falha ao retroceder a sessão: ${v?.reason ?? ''}`,
  'rewind.identityUnavailable':
    'Este snapshot não possui identidade de prompt para retroceder a.',
  'rewind.loading': 'Carregando snapshots de retrocesso...',
  'rewind.promptFallback': (v) => `Prompt ${v?.id ?? ''}`,
  'rewind.rewinding': 'Retrocedendo...',
  'rewind.subtitle':
    'Apenas a conversa é retrocedida. Os arquivos não são alterados.',
  'rewind.title': 'Retroceder Conversa',
  'rewind.turn': (v) => `Prompt ${v?.turn ?? 0}`,
  'local.rename': 'Renomear sessão atual',
  'rename.empty':
    'Por favor, insira um nome de sessão, por exemplo /rename projeto de depuração, ou use /rename --auto.',
  'rename.success': (v) => `Sessão renomeada para ${v?.['name'] ?? ''}`,
  'local.reset': 'Redefinir a conversa atual',
  'local.resume': 'Retomar uma sessão anterior',
  'local.skills': 'Ver habilidades disponíveis',
  'local.stats': 'Ver estatísticas da sessão',
  'local.tasks': 'Ver tarefas em segundo plano',
  'local.status': 'Mostrar informações da versão',
  'local.theme': 'Alterar tema',
  'local.settings': 'Visualizar e editar configurações',
  'local.schedule': 'Gerenciar tarefas agendadas',
  'local.extensions':
    'Gerenciar extensões. Uso: /extensions gerenciar|instalar <origem>',
  'extensions.label': 'extensão',
  'extensions.action.failed': (v) =>
    `A ação da extensão falhou${v?.name ? ` para "${v.name}"` : v?.source ? ` de "${v.source}"` : ''}: ${v?.error ?? 'Erro desconhecido'}`,
  'extensions.commands.refreshFailed':
    'Falha ao atualizar os comandos da extensão.',
  'extensions.install.failed': (v) =>
    `Falha ao instalar a extensão ${v?.source ? ` a partir de "${v.source}"` : ''}: ${v?.error ?? 'Erro desconhecido'}`,
  'extensions.manage.agents': 'Agentes:',
  'extensions.manage.actions': 'Ações da extensão',
  'extensions.manage.add': 'Adicionar',
  'extensions.manage.checkingUpdates': 'Verificando atualizações...',
  'extensions.manage.checkUpdates': 'Verificar atualizações',
  'extensions.manage.commands': 'Comandos:',
  'extensions.manage.contextFiles': 'Arquivos de contexto:',
  'extensions.manage.count': (v) => `${v?.count ?? 0} extensões instaladas`,
  'extensions.manage.setting.disabled': 'Desativado',
  'extensions.manage.setting.default': 'Padrão',
  'extensions.manage.setting.enabled': 'Ativado',
  'extensions.manage.setting.unknown': 'Indisponível',
  'extensions.manage.setting.unavailableDescription':
    'As configurações de extensão escopadas não foram retornadas. Reinicie o qwen serve e tente novamente.',
  'extensions.manage.userSetting': 'Configuração global',
  'extensions.manage.userSettingDescription':
    'Aplica-se aos seus espaços de trabalho, a menos que uma configuração de espaço de trabalho a sobrescreva.',
  'extensions.manage.workspaceSetting': 'Configuração de espaço de trabalho',
  'extensions.manage.workspaceSettingDescription':
    'Aplica-se apenas ao espaço de trabalho atual.',
  'extensions.manage.disable': 'Desativar Extensão',
  'extensions.manage.disabled': (v) =>
    `Extensão "${v?.name ?? 'extensão'}" desativada.`,
  'extensions.manage.disabling': (v) =>
    `Desativando a extensão "${v?.name ?? 'extensão'}"…`,
  'extensions.manage.inherited': (v) =>
    `A extensão "${v?.name ?? 'extensão'}" agora usa a configuração global.`,
  'extensions.manage.inheriting': (v) =>
    `Restabelecendo a extensão "${v?.name ?? 'extensão'}" para a configuração global…`,
  'extensions.manage.empty': 'Nenhuma extensão instalada.',
  'extensions.manage.emptyAgents': 'Esta extensão não possui agentes.',
  'extensions.manage.emptyCommands': 'Esta extensão não tem comandos.',
  'extensions.manage.emptyContextFiles':
    'Esta extensão não tem arquivos de contexto.',
  'extensions.manage.emptyDescription':
    'Instale uma extensão para adicionar comandos, habilidades, agentes ou servidores MCP.',
  'extensions.manage.emptyMcpServers': 'Esta extensão não tem servidores MCP.',
  'extensions.manage.emptySkills': 'Esta extensão não tem habilidades.',
  'extensions.manage.enable': 'Ativar Extensão',
  'extensions.manage.enabled': (v) =>
    `Extensão "${v?.name ?? 'extensão'}" ativada.`,
  'extensions.manage.enabling': (v) =>
    `Habilitar a extensão "${v?.name ?? 'extensão'}"…`,
  'extensions.manage.install': 'Instalar',
  'extensions.manage.installDescription':
    'Insira uma fonte do GitHub, Git ou npm, ou envie um arquivo de extensão (archive).',
  'extensions.manage.sourceTab': 'Fonte',
  'extensions.manage.archiveTab': 'Arquivo',
  'extensions.manage.archiveSelect': 'Selecione um arquivo .zip ou .tar.gz.',
  'extensions.manage.archiveSelected': (v) =>
    `Arquivo selecionado: ${v?.name ?? 'arquivo de extensão'}`,
  'extensions.manage.archiveTooLarge':
    'Os arquivos de extensão devem ter no máximo 10 MB.',
  'extensions.manage.archiveEmpty':
    'O arquivo de extensão selecionado está vazio.',
  'extensions.manage.archiveInvalid':
    'Selecione um arquivo de extensão .zip ou .tar.gz com um nome de arquivo válido de até 255 bytes.',
  'extensions.manage.installSelectPluginDescription': (v) =>
    `Escolha um plugin de "${v?.marketplace ?? 'este mercado de aplicativos'}".`,
  'extensions.manage.installTitle': 'Adicionar extensão',
  'extensions.manage.installType': 'Tipo de instalação:',
  'extensions.manage.mcpServers': 'Servidores MCP:',
  'extensions.manage.marketplaceRoot': 'Raiz do Marketplace',
  'extensions.manage.name': 'Nome:',
  'extensions.manage.notUpdatable': 'não pode ser atualizado',
  'extensions.manage.operationFailed': 'Falha na operação da extensão.',
  'extensions.manage.noDescription': 'Sem descrição',
  'extensions.manage.noMatches': 'Nenhuma extensão correspondente.',
  'extensions.manage.origin': 'Origem:',
  'extensions.manage.overview': 'Visão geral',
  'extensions.manage.path': 'Caminho:',
  'extensions.manage.queued': (v) =>
    `Ação da extensão agendada para "${v?.name ?? 'extensão'}".`,
  'extensions.manage.refreshFailed': (v) =>
    `A ação da extensão foi concluída, mas a atualização da sessão falhou${v?.error ? `: ${v.error}` : '.'}`,
  'extensions.manage.restartRequired': 'atualizado; reinício necessário',
  'extensions.manage.search': 'Buscar extensões…',
  'extensions.manage.selectExtension': 'Escolha uma extensão',
  'extensions.manage.settings': 'Configurações:',
  'extensions.manage.skills': 'Habilidades:',
  'extensions.manage.source': 'Fonte:',
  'extensions.manage.sourcePlaceholder': 'https://github.com/owner/repository',
  'extensions.manage.status': 'Status:',
  'extensions.manage.status.disabled': 'desativado',
  'extensions.manage.status.enabled': 'habilitado',
  'extensions.manage.title': 'Gerenciar Extensões',
  'extensions.manage.unknownUpdate': 'desconhecido',
  'extensions.manage.uninstalled': (v) =>
    `Extensão "${v?.name ?? 'extensão'}" desinstalada.`,
  'extensions.manage.uninstalling': (v) =>
    `Desinstalando extensão "${v?.name ?? 'extensão'}"…`,
  'extensions.manage.uninstallAction': 'Desinstalar Extensão',
  'extensions.manage.uninstallConfirm': (v) =>
    `Desinstalar a extensão "${v?.name ?? 'extensão'}"?`,
  'extensions.manage.upToDate': 'em dia',
  'extensions.manage.update': 'Atualizar Extensão',
  'extensions.manage.updateAvailable': 'atualização disponível',
  'extensions.manage.updateError': 'falha na verificação de atualizações',
  'extensions.manage.updateComplete': 'atualizado',
  'extensions.manage.updatedWithWarnings': 'atualizado com avisos',
  'extensions.manage.updateStatus': 'Status da atualização:',
  'extensions.manage.updating': 'atualizando…',
  'extensions.manage.updatingExtension': (v) =>
    `Atualizando a extensão "${v?.name ?? 'extensão'}"…`,
  'extensions.manage.updated': (v) =>
    `A extensão "${v?.name ?? 'extensão'}" foi atualizada.`,
  'extensions.manage.updatedWithVersion': (v) =>
    `A extensão "${v?.name ?? 'extensão'}" foi atualizada para v${v?.version ?? ''}.`,
  'extensions.manage.version': 'Versão:',
  'extensions.manage.viewDetails': 'Ver detalhes',
  'extensions.install.installed': (v) =>
    `Extensão "${v?.name ?? 'extensão'}" instalada.`,
  'extensions.install.installedWithVersion': (v) =>
    `Extensão "${v?.name ?? 'extensão'}" v${v?.version ?? ''} instalada.`,
  'extensions.install.missingOptionValue': (v) =>
    `Valor ausente para ${v?.option ?? 'opção'}`,
  'extensions.install.requestFailed': 'Falha ao instalar a extensão',
  'extensions.install.started': (v) =>
    `Instalando a extensão de "${v?.source ?? ''}"...`,
  'extensions.install.unknownOption': (v) =>
    `Opção desconhecida ${v?.option ?? ''}`,
  'extensions.install.usage': 'Uso: /extensions manage|install <source>',
  'extensions.install.waitForSession':
    'Aguarde a sessão se conectar antes de instalar uma extensão.',
  'local.tools': 'Liste as ferramentas disponíveis. Uso: /tools [desc]',
  'loadWarning.commands':
    'Falha ao carregar a lista de comandos; os comandos com barra podem estar incompletos.',
  'loadWarning.context':
    'Falha ao carregar o contexto da sessão; o modo atual pode estar impreciso.',
  'loadWarning.models':
    'Falha ao carregar a lista de modelos; alguns detalhes de modelos podem estar indisponíveis.',
  'mcp.action.auth': 'Autenticar',
  'mcp.action.authHint': 'Ainda não exposto pelo daemon',
  'mcp.action.authMessage': 'O daemon serve ainda não expõe autenticação MCP.',
  'mcp.action.clearAuth': 'Limpar Autenticação',
  'mcp.action.disable': 'Desativar',
  'mcp.action.done': (v) => `${v?.action ?? 'Ação'} concluído.`,
  'mcp.action.enable': 'Habilitar',
  'mcp.action.enableMessage':
    'O servidor do daemon ainda não expõe habilitar/desabilitar MCP.',
  'mcp.action.failed': (v) => `Falha: ${v?.error ?? ''}`,
  'mcp.action.running': (v) => `${v?.action ?? 'Ação'}...`,
  'mcp.action.reauth': 'Reautenticar',
  'mcp.action.approve': 'Aprovar',
  'mcp.actions': 'Ações do servidor',
  'mcp.annotation.destructive': 'destrutivo',
  'mcp.annotation.idempotent': 'idempotente',
  'mcp.annotation.openWorld': 'aberto-mundo',
  'mcp.annotation.readOnly': 'somente leitura',
  'mcp.annotations': 'Anotações',
  'mcp.oauth.server': 'Servidor',
  'mcp.oauth.starting': (v) =>
    `Iniciando autenticação OAuth para o servidor MCP '${v?.['name'] ?? ''}'...`,
  'mcp.oauth.title': 'Autenticação OAuth',
  'mcp.oauth.timeout':
    'A autenticação expirou. Atualize para verificar o status.',
  'mcp.oauth.authenticationFailed': 'A autenticação falhou.',
  'mcp.oauth.statusFailed':
    'Não foi possível verificar o status da autenticação.',
  'mcp.oauth.serverRemoved':
    'O servidor MCP foi removido durante a autenticação.',
  'mcp.clientBudget': (v) =>
    `${v?.count ?? 0}/${v?.budget ?? 0} clientes · ${v?.mode ?? 'desligado'}`,
  'mcp.command': 'Comando',
  'mcp.description': 'Descrição:',
  'mcp.descriptionTitle': 'Descrição',
  'mcp.basicInfo': 'Informações básicas',
  'mcp.action.reconnect': 'Reconectar',
  'mcp.action.edit': 'Editar',
  'mcp.reconnect.skipped': (v) =>
    `A reconexão não foi concluída: ${v?.reason ?? 'razão desconhecida'}.`,
  'mcp.reconnect.authenticationRequired':
    'É necessária autenticação antes de reconectar.',
  'mcp.action.restart': 'Reiniciar',
  'mcp.action.tools': 'Ver ferramentas',
  'mcp.action.toolsHint': 'Digite para inspecionar',
  'mcp.empty': 'Nenhum servidor MCP configurado.',
  'mcp.emptyDescription': 'Adicione um servidor MCP para gerenciá-lo aqui.',
  'mcp.emptyTools': 'Nenhuma ferramenta descoberta.',
  'mcp.expand': 'Expandir servidor MCP',
  'mcp.collapse': 'Recolher servidor MCP',
  'mcp.inputSchema': 'Esquema de entrada',
  'mcp.loadingStatus': 'Carregando status do MCP...',
  'mcp.loadingTools': 'Carregando ferramentas...',
  'mcp.name': 'Nome',
  'mcp.noDescription': 'Sem descrição',
  'mcp.noMatches': 'Nenhum servidor MCP correspondente.',
  'mcp.add.button': 'Adicionar',
  'mcp.add.adding': 'Adicionando servidor MCP…',
  'mcp.add.title': 'Adicionar servidor MCP',
  'mcp.add.description':
    'Salve um servidor MCP neste espaço de trabalho com um nome e uma configuração.',
  'mcp.add.name': 'Nome',
  'mcp.add.serverDescription': 'Descrição',
  'mcp.add.serverDescriptionPlaceholder': 'Descreva este servidor MCP',
  'mcp.add.scope': 'Localização',
  'mcp.add.scope.global': 'Global',
  'mcp.add.nameRequired': 'Insira o nome de um servidor MCP.',
  'mcp.add.config': 'Configuração (JSON)',
  'mcp.add.configInvalid': 'A configuração deve ser um objeto JSON.',
  'mcp.add.done': (v) => `Adicionado ${v?.name ?? 'Servidor MCP'}.`,
  'mcp.edit.title': 'Editar Servidor MCP',
  'mcp.edit.description':
    'Atualize a descrição ou a configuração. O nome e a localização não podem ser alterados.',
  'mcp.edit.save': 'Salvar Alterações',
  'mcp.edit.saving': 'Salvando Alterações…',
  'mcp.edit.done': (v) => `Atualizado ${v?.name ?? 'Servidor MCP'}.`,
  'mcp.edit.notFound':
    'O servidor MCP não está mais presente nas configurações.',
  'mcp.runtime.notUpdated':
    'A configuração foi salva, mas a sessão atual não foi atualizada.',
  'mcp.runtime.removeNotUpdated':
    'A configuração foi excluída, mas a sessão atual não foi atualizada.',
  'mcp.discovery.empty': 'Nenhum servidor MCP está configurado.',
  'mcp.discovery.timeout':
    'A descoberta do MCP está demorando mais do que o esperado. Recarregue para verificar novamente.',
  'mcp.add.settingsUnavailable':
    'As configurações do espaço de trabalho estão indisponíveis.',
  'mcp.action.remove': 'Excluir',
  'mcp.remove.title': 'Excluir Servidor MCP',
  'mcp.remove.description': (v) =>
    `Remover o servidor MCP “${v?.['name'] ?? ''}” deste espaço de trabalho?`,
  'mcp.remove.description.global': (v) =>
    `Remover o servidor MCP “${v?.['name'] ?? ''}” das configurações globais?`,
  'mcp.remove.done': (v) => `Excluir ${v?.name ?? 'Servidor MCP'} com sucesso.`,
  'mcp.remove.notWorkspace':
    'Este servidor MCP não está definido nas configurações do espaço de trabalho.',
  'mcp.source.all': 'Todos',
  'mcp.noSchema': 'Nenhum esquema de entrada.',
  'mcp.oauth.open': 'Abrir página de autenticação',
  'mcp.serverTool': 'Ferramenta do servidor',
  'mcp.servers': (v) => `${v?.count ?? 0} servidores`,
  'mcp.configuredServers': 'Servidores MCP configurados:',
  'mcp.fromExtension': (v) => `(de ${v?.['name'] ?? ''})`,
  'mcp.extensionMcp': 'Extensão MCP',
  'mcp.invalidReason': (v) => `inválido: ${v?.reason ?? ''}`,
  'mcp.invalidReasonLabel': 'Motivo:',
  'mcp.invalidToolHelp':
    'As ferramentas devem ter nome e descrição para serem usadas pelo LLM.',
  'mcp.invalidToolWarning':
    'Aviso: Esta ferramenta não pode ser chamada pelo LLM.',
  'mcp.manageServers': 'Gerenciar servidores MCP',
  'mcp.viewDetails': 'Ver detalhes',
  'mcp.parameters': 'Parâmetros:',
  'mcp.required': ' obrigatório',
  'mcp.resources': 'Recursos',
  'mcp.resourcesUnavailable': 'Detalhes dos recursos indisponíveis.',
  'mcp.noResources': 'Sem recursos.',
  'mcp.resourceCount': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'recurso' : 'recursos'}`,
  'mcp.promptCount': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'comando' : 'comandos'}`,
  'mcp.resource.uriLabel': 'URI:',
  'mcp.resource.nameLabel': 'Nome:',
  'mcp.resource.mimeTypeLabel': 'Tipo MIME:',
  'mcp.resource.sizeLabel': 'Tamanho:',
  'mcp.resource.bytes': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'byte' : 'bytes'}`,
  'mcp.scrollPosition': (v) => `${v?.current ?? 0}/${v?.total ?? 0}`,
  'mcp.shortcut.back': 'Esc para voltar',
  'mcp.shortcut.close': 'Esc para fechar',
  'mcp.shortcut.selectBack':
    '↑↓ para navegar · Enter para selecionar · Esc para voltar',
  'mcp.shortcut.selectClose':
    '↑↓ para navegar · Enter para selecionar · Esc para fechar',
  'mcp.settings': 'Configurações',
  'mcp.extension': (v) => `Extensão: ${v?.['name'] ?? ''}`,
  'mcp.starting': (v) =>
    `⏳ Os servidores MCP estão iniciando (${v?.count ?? 0} em inicialização)...`,
  'mcp.startingNote':
    'Observação: A primeira inicialização pode levar mais tempo. A disponibilidade de ferramentas será atualizada automaticamente.',
  'mcp.restartSkipped': (v) =>
    `Pulado ${v?.['name'] ?? ''}: ${v?.reason ?? ''}`,
  'mcp.restarted': (v) =>
    `Reiniciado ${v?.['name'] ?? ''} em ${v?.duration ?? 0} ms`,
  'mcp.restartEntries': (v) =>
    `Reiniciado ${v?.restarted ?? 0}/${v?.total ?? 0} ${v?.['name'] ?? ''} entradas${v?.failedReasons ? ` (falha: ${v.failedReasons})` : ''}`,
  'mcp.source': 'Fonte',
  'mcp.source.bundled': 'Incorporado',
  'mcp.source.extension': 'Extensão',
  'mcp.source.project': 'Projeto MCP (.mcp.json)',
  'mcp.source.workspace': 'Configurações do Espaço de Trabalho',
  'mcp.source.user': 'Configurações Globais',
  'mcp.status': 'Status',
  'mcp.status.blocked': 'Bloqueado',
  'mcp.status.authenticating': 'Autenticando',
  'mcp.status.authenticationFailed': 'Falha de autenticação',
  'mcp.status.needsAuthentication': 'Precisa de autenticação',
  'mcp.status.needsApproval': 'Precisa de aprovação',
  'mcp.status.rejected': 'Rejeitado',
  'mcp.status.connected': 'conectado',
  'mcp.status.standby': 'De espera',
  'mcp.status.connecting': 'conectando',
  'mcp.status.disconnected': 'desconectado',
  'mcp.status.disconnectedTitle': 'Desconectado',
  'mcp.status.disabled': 'desativado',
  'mcp.status.ready': 'Pronto',
  'mcp.status.starting':
    'Iniciando... (a primeira inicialização pode levar mais tempo)',
  'mcp.status.unknown': 'desconhecido',
  'mcp.tipDesc': 'para exibir as descrições do servidor e das ferramentas',
  'mcp.tipNodesc': 'esconder descrições',
  'mcp.tipSchema': 'exibir esquemas de parâmetros da ferramenta',
  'mcp.tips': '💡 Dicas:',
  'mcp.toolCount': (v) => `Ferramenta ${v?.count ?? 0}`,
  'mcp.toolsCount': (v) => `Ferramentas ${v?.count ?? 0}`,
  'mcp.toolsLabel': 'Ferramentas:',
  'mcp.title': 'Servidores MCP',
  'mcp.toolDetail': 'Detalhes da Ferramenta',
  'mcp.tools': 'Ferramentas',
  'mcp.toolsForServer': (v) => `Ferramentas para ${v?.name ?? 'Servidor'}`,
  'mcp.transport': 'Protocolo de Transporte',
  'mcp.use': 'Usar',
  'mcp.userMcp': 'MCP Global',
  'mcp.workingDirectory': 'Diretório de Trabalho',
  'goal.aborted': 'Objetivo abortado',
  'goal.blocked': 'Objetivo bloqueado',
  'goal.usageLimited': 'Uso do objetivo limitado',
  'goal.paused': 'Objetivo pausado',
  'goal.achieved': 'Objetivo alcançado',
  'goal.check': 'Verificação do objetivo',
  'goal.cleared': 'Objetivo removido',
  'goal.failed': 'Objetivo não pôde ser alcançado',
  'goal.judge': 'Juiz',
  'goal.label': 'Objetivo',
  'goal.expandDetails': 'Expandir detalhes',
  'goal.collapseDetails': 'Colapsar detalhes',
  'goal.lastCheck': 'Última verificação',
  'goal.notYetMet': 'Ainda não atingido',
  'goal.set': 'Objetivo definido',
  'goal.statusActive': '/goal ativo',
  'goal.status.active': 'Em andamento',
  'goal.status.paused': 'Pausado',
  'goal.status.blocked': 'Bloqueado',
  'goal.status.usage_limited': 'Uso limitado',
  'goal.status.complete': 'Concluído',
  'goal.activity.idle': 'Aguardando',
  'goal.activity.running': 'Trabalhando',
  'goal.activity.verifying': 'Verificando',
  'goal.edit': 'Editar meta',
  'goal.pause': 'Pausar objetivo',
  'goal.resume': 'Retomar objetivo',
  'goal.turn': (v) => `${v?.count ?? 0} volta`,
  'goal.turnLabel': (v) => `voltar ${v?.count ?? 0}`,
  'goal.turns': (v) => `${v?.count ?? 0} voltas`,
  'goal.turnsOfBudget': (v) =>
    `${v?.count ?? 0} / ${v?.budget ?? 0} ${v?.budget === 1 ? 'volta' : 'voltas'}`,
  'goal.activeOfBudget': (v) => `${v?.used ?? ''} / ${v?.budget ?? ''}`,
  'goal.tokens': (v) => `${v?.used ?? 0} tokens`,
  'goal.tokensOfBudget': (v) => `${v?.used ?? 0} / ${v?.budget ?? 0} tokens`,
  'goals.title': 'Metas',
  'goals.subtitle':
    'Uma meta mantém sua sessão funcionando até que a condição seja atendida. Apenas as sessões atualmente carregadas aparecem aqui — uma meta avança somente enquanto sua sessão estiver em execução.',
  'goals.loading': 'Carregando metas…',
  'goals.count': (v) =>
    `${v?.count ?? 0} ${Number(v?.count) === 1 ? 'meta' : 'metas'} em andamento`,
  'goals.empty': 'Nenhuma meta ativa. Defina uma com /goal <condição>.',
  'goals.refresh': 'Atualizar',
  'goals.new': 'Nova meta',
  'goals.workspace': 'Espaço de trabalho',
  'goals.newHint':
    'A meta começa em uma nova sessão e continua até que sua condição seja atendida. Para um limite de turnos forçado ou de tempo, use /config model.goalMaxTurns=20 ou /config model.goalMaxActiveMinutes=30 no chat; ela passa a valer após o reinício do daemon, para Metas criadas depois.',
  'goals.condition': 'Condição',
  'goals.conditionPlaceholder':
    'por exemplo, `npm test` retorna 0 e `npm run lint` não apresenta avisos (cole a saída); não modifique os arquivos de teste; como orientação do modelo, pare após 20 turnos bloqueado',
  'goals.cancel': 'Cancelar',
  'goals.create': 'Definir meta',
  'goals.creating': 'Iniciando…',
  'goals.saving': 'Salvando…',
  'goals.save': 'Salvar',
  'goals.edit': 'Editar meta',
  'goals.objective': 'Objetivo',
  'goals.clear': 'Limpar meta',
  'goals.clearConfirm': (v) => `Excluir a meta "${v?.condition ?? ''}"?`,
  'goals.running': 'Em andamento',
  'goals.idle': 'Aguardando',
  'goals.dropped': (v) =>
    `Sessões inacessíveis: ${v?.count ?? 0}. As metas em execução nelas não aparecem nesta lista.`,
  'goals.workspacesSkipped': (v) =>
    `Espaços de trabalho não exibidos (não confiáveis ou remotos): ${v?.count ?? 0}.`,
  'goals.notYetEvaluated': 'ainda não avaliado',
  'goals.openSessionHint': 'Abra a sessão desta meta.',
  'goals.viewAll': 'Ver todas as metas.',
  'goals.filterAll': 'Todos',
  'goals.filterActive': 'Em andamento',
  'goals.attention': 'Precisa de atenção',
  'goals.search': 'Buscar metas ou sessões',
  'goals.allWorkspaces': 'Todos os espaços de trabalho',
  'goals.sort': 'Ordenar metas',
  'goals.newest': 'Mais recentes primeiro',
  'goals.budgetSort': 'Maior uso de orçamento',
  'goals.reset': 'Limpar filtros',
  'goals.noMatches': 'Nenhum objetivo corresponde a esses filtros.',
  'goals.confirmClear':
    'Excluir este objetivo? Isso interrompe a continuação autônoma e mantém a conversa.',
  'goals.confirmRenew':
    'Retomar autoriza outra janela de orçamento para execução autônoma.',
  'goals.renew': 'Autorizar e retomar',
  'goals.details': 'Detalhes do objetivo',
  'goals.blockedHint':
    'Abra a sessão para resolver o bloqueio antes de retomar.',
  'goals.limitedHint':
    'Verifique a sessão para identificar a causa antes de tentar novamente.',
  'goals.error.goalChanged': 'A meta mudou. Revise-a e tente novamente.',
  'goals.budget.turns': 'Voltas.',
  'goals.budget.tokens': 'Tokens.',
  'goals.budget.time': 'Tempo ativo.',
  'goals.error.emptyCondition': 'Insira uma condição para a meta.',
  'goals.error.clearKeyword': (v) =>
    `"${v?.word ?? ''}" cancela uma meta em vez de criar uma. Descreva a condição a ser alcançada.`,
  'goals.error.createFailed': 'Falha ao iniciar a meta',
  'goals.error.workspaceUnavailable':
    'O espaço de trabalho selecionado não está disponível ou não é confiável.',
  'goals.error.saveFailed': 'Falha ao salvar a meta.',
  'goals.error.goalUnavailable': 'A meta não está mais disponível.',
  'goals.error.requiresObjective': (v) =>
    `/goal ${v?.keyword ?? 'definir'} exige um objetivo.`,
  'goals.error.invalidCommand': 'Comando inválido /goal.',
  'goals.error.goalsUnavailable':
    'A visão de metas não está disponível nesta superfície.',
  'goals.error.attachmentsUnsupported': 'Remova anexos antes de usar /goal.',
  'goals.error.editFailed': 'Falhou ao editar a meta',
  'goals.error.pauseFailed': 'Falhou ao pausar a meta',
  'goals.error.resumeFailed': 'Falhou ao retomar a meta',
  'goals.error.clearFailed': 'Falhou ao limpar a meta',
  'goals.error.controlBusy':
    'Outro controle de meta ainda está em execução. Tente novamente quando terminar.',
  'memory.add': 'Adicionar',
  'memory.add.desc': 'Escreva uma memória duradoura',
  'memory.autoDream': (v) =>
    `Sonho automático: ${v?.status ?? 'desconhecido'} · ${v?.lastDream ?? 'nunca'} · /dream para executar`,
  'memory.autoDreamUnsupported':
    'As configurações do sonho automático ainda não estão disponíveis no shell da web.',
  'memory.autoFolder': 'Abrir pasta de memória automática',
  'memory.autoMemory': (v) => `Auto-memória: ${v?.status ?? 'desconhecido'}`,
  'memory.autoMemoryUnsupported':
    'As configurações de auto-memória ainda não estão disponíveis no shell da web.',
  'memory.autoSkill': (v) =>
    `Habilidade automática: ${v?.status ?? 'desconhecido'}`,
  'memory.autoSkillUnsupported':
    'As configurações do auto-habilidade ainda não estão disponíveis no shell da web.',
  'memory.chooseScope': 'Escolha onde salvar a memória',
  'memory.closed': 'Painel de memória fechado.',
  'memory.contentEmpty': 'O conteúdo da memória está vazio.',
  'memory.file': 'Arquivo de memória',
  'memory.fileOpen': 'Arquivo de memória aberto.',
  'memory.fileTruncated':
    'O texto completo do arquivo de memória não está disponível. A edição está desativada.',
  'memory.files': 'Arquivos de memória',
  'memory.footer': 'Digite para confirmar · Esc para cancelar',
  'memory.footer.back': 'Esc para voltar',
  'memory.global': 'Usuário',
  'memory.global.desc': 'Salvo no arquivo de memória global do usuário',
  'memory.globalReadUnsupported':
    'A memória global está fora do espaço de trabalho delimitado, portanto a API de leitura de arquivos do daemon atual não consegue abrir seu conteúdo.',
  'memory.loading': 'Carregando memória...',
  'memory.loadingFile': 'Carregando arquivo de memória...',
  'memory.lastDream': '5 horas atrás',
  'memory.menu': 'Memória',
  'memory.never': 'nunca',
  'memory.noFiles': 'Nenhum arquivo de memória encontrado.',
  'memory.on': 'ligado',
  'memory.openFolderUnsupported':
    'Abrir a pasta de auto-memória ainda não está disponível no shell da web.',
  'memory.placeholder': (v) => `Escreva o conteúdo ${v?.scope ?? 'memória'}...`,
  'memory.project': 'Espaço de trabalho',
  'memory.project.desc': 'Salvo no arquivo de memória deste espaço de trabalho',
  'memory.refresh': 'Atualizar',
  'memory.refresh.desc': 'Recarregar informações do arquivo de memória',
  'memory.refreshed': 'Memória atualizada.',
  'memory.refreshFailed':
    'Não foi possível atualizar a memória. Tente novamente.',
  'memory.refreshSuperseded':
    'A memória mudou durante a atualização. Tente novamente.',
  'memory.save': 'Salvar Memória',
  'memory.savedIn': (v) => `Salvo em ${v?.path ?? ''}`,
  'memory.saved': (v) =>
    `${v?.scope ?? 'Memória'} salvo: ${v?.bytes ?? 0} bytes -> ${v?.path ?? ''}`,
  'memory.saving': 'Salvando...',
  'memory.show': 'Exibir',
  'memory.show.desc': 'Exibir arquivos de memória configurados',
  'memory.status': 'Arquivos de espaço de trabalho e de memória do usuário',
  'memory.unknown': 'desconhecido',
  'memory.write': 'Escrever conteúdo de memória',
  'mode.auto': 'Aprovação do classificador',
  'mode.auto.desc':
    'Usa um classificador para aprovar chamadas de ferramenta seguras e bloquear ou solicitar as arriscadas',
  'mode.auto.notice':
    'Modo automático ativado. Um classificador LLM avalia cada chamada de ferramenta e aprova automaticamente ações seguras, bloqueia as arriscadas. Para sair: Shift+Tab ou /approval-mode padrão.',
  'mode.footer': '(Use Enter para selecionar, Esc para cancelar)',
  'mode.name.plan': 'plano',
  'mode.name.default': 'padrão',
  'mode.name.auto-edit': 'editar automaticamente',
  'mode.name.auto': 'automático',
  'mode.name.yolo': 'yolo',
  'plan.toggle.on': 'Planejar',
  'plan.toggle.off': (v) =>
    `Planejamento; execute com ${v?.mode} após aprovação. Clique para sair do planejamento.`,
  'toolName.exit_plan_mode': 'Confirmar execução do plano',
  'approval.option.executePlan': (v) => `Aprovar e executar · ${v?.mode}`,
  'approval.option.executeHere': (v) => `Executar nesta sessão · ${v?.mode}`,
  'approval.option.executeHereShort': 'Executar nesta sessão',
  'approval.planSubSessionFailed':
    'Não foi possível confirmar o lançamento da sub-sessão. Verifique o resultado da ferramenta antes de tentar novamente.',
  'approval.option.executeInSubSession': (v) =>
    `Executar em nova sub-sessão (apenas plano) · ${v?.mode}`,
  'approval.option.executeInSubSessionShort': 'Executar em nova subsessão',
  'approval.plan.hereDescription':
    'Manter o contexto de planejamento e sair do modo Plan aqui',
  'approval.plan.subSessionDescription':
    'Apenas planejar; deixa esta sessão no modo Plan',
  'approval.plan.chooseDestination': 'Escolher o alvo de execução',
  'approval.plan.chooseMode': 'Modo de aprovação de execução',
  'approval.plan.chooseModel': 'Modelo e esforço de raciocínio',
  'approval.plan.switchedToSubSession':
    'Alterado para uma nova subsessão para manter o modelo desta sessão inalterado.',
  'approval.plan.resetModel': 'Redefinir',
  'approval.plan.noReasoning': 'Não suportado',
  'mode.label.plan': 'Planejamento',
  'mode.label.default': 'Solicitar aprovação',
  'mode.label.auto-edit': 'Editar automaticamente',
  'mode.label.auto': 'Aprovação de Classificador',
  'mode.label.yolo': 'Acesso Total',
  'mode.listLabel.plan': 'Plano (plano)',
  'mode.listLabel.default': 'Solicitar Aprovação (padrão)',
  'mode.listLabel.auto-edit': 'Edição Automática (auto-edit)',
  'mode.listLabel.auto': 'Aprovação de Classificador (auto)',
  'mode.listLabel.yolo': 'Acesso Total (yolo)',
  'mode.desc.plan':
    'Apenas analisar, não modificar arquivos nem executar comandos',
  'mode.desc.default':
    'Pergunte antes de executar comandos, editar arquivos ou acessar recursos externos',
  'mode.desc.auto-edit':
    'Aprove automaticamente edições de arquivo e pergunte antes da execução de comandos ou outras ações sensíveis',
  'mode.desc.auto':
    'Avalie o risco das ferramentas automaticamente, execute ações seguras e confirme as arriscadas',
  'mode.desc.yolo':
    'Aprove automaticamente todas as chamadas de ferramenta em contextos confiáveis',
  'mode.select': 'Modo de Aprovação',
  'mode.changePending':
    'Uma mudança de modo ou confirmação de plano está pendente. Tente novamente quando terminar.',
  'mode.autoApproved': ((v) =>
    v?.tool
      ? `Aprovado automaticamente: ${v.tool}`
      : 'Chamada de ferramenta pendente aprovada automaticamente pela troca de modo.') as MessageValue,
  'mode.auto-edit': 'Aceitar alterações automaticamente',
  'mode.auto-edit.desc':
    'Aprovar automaticamente operações de leitura/escrita de arquivos',
  'mode.default': 'Modo padrão',
  'mode.default.desc': 'Perguntar antes de cada chamada de ferramenta',
  'mode.plan': 'Modo de planejamento',
  'mode.plan.desc': 'Analisar e planejar sem executar ferramentas',
  'mode.unknown': 'modo desconhecido',
  'mode.yolo': 'Modo YOLO',
  'mode.yolo.desc': 'Aprovar automaticamente todas as operações',
  'plan.title': 'Plano',
  'model.contextWindow': 'Janela de contexto',
  'model.contextWindow.unknown': '(desconhecido)',
  'model.current': (v) => `atual: ${v?.model ?? 'desconhecido'}`,
  'model.modality': 'Modalidade',
  'model.modality.text': 'texto',
  'model.modality.textOnly': 'somente texto',
  'model.modality.image': 'imagem',
  'model.modality.pdf': 'PDF',
  'model.modality.audio': 'áudio',
  'model.modality.video': 'vídeo',
  'model.baseUrl': 'URL base',
  'model.apiKey': 'Chave de API',
  'model.default': '(padrão)',
  'model.notSet': '(não definido)',
  'model.footer': 'Digite para selecionar, ↑↓ navegar, Esc para fechar',
  'model.searchHint': 'Pressione / para buscar',
  'model.fastHint': 'para sugestões e tarefas laterais',
  'model.refresh': 'Atualizar modelos',
  'model.refreshing': 'Atualizando modelos…',
  'model.refreshFailed': (v) =>
    `Não foi possível atualizar os modelos: ${v?.error ?? ''}`,
  'model.noMatch': (v) => `Nenhum modelo correspondente a "${v?.query ?? ''}"`,
  'model.unavailable':
    'Os modelos não estão disponíveis; o padrão do daemon será usado.',
  'model.none': 'Nenhum modelo disponível',
  'model.select': 'Selecionar modelo',
  'model.manage': 'Gerenciar modelos',
  'model.favorites': 'Favoritos',
  'model.recent': 'Usados recentemente',
  'model.pin': 'Adicionar aos favoritos',
  'model.unpin': 'Remover dos favoritos',
  'model.section': 'Modelo',
  'model.alias': 'Aliado local',
  'model.samples': 'Amostras insuficientes',
  'model.success': 'Sucesso',
  'model.ttft': (v) => `TTFT médio ${v?.['ms']} ms`,
  'model.search': 'Buscar modelos',
  'reasoning.options': 'Opções',
  'reasoning.thinking': 'Raciocínio',
  'reasoning.thinkingOff': 'Raciocínio desativado',
  'reasoning.effort': 'Esforço',
  'reasoning.effort.none': 'Desativado',
  'reasoning.effort.default': 'Ativado',
  'reasoning.effort.low': 'Baixo',
  'reasoning.effort.medium': 'Médio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Extra Alto',
  'reasoning.effort.max': 'Máximo',
  'reasoning.updateFailed': 'Falha ao atualizar as opções de raciocínio',
  'model.setFast': 'Definir modelo rápido',
  'model.setVoice': 'Definir modelo de voz',
  'auth.purpose.label': 'Propósito do modelo',
  'auth.purpose.chat': 'Conversa',
  'auth.purpose.chatHint':
    'Use este provedor para conversas. O modelo atual é mantido quando está incluído nas configurações.',
  'auth.purpose.video': 'Geração de vídeo',
  'auth.purpose.videoHint':
    'Escolha a API de vídeo implementada por este endpoint HTTPS.',
  'auth.videoProtocol': 'Protocolo de vídeo',
  'auth.videoBaseUrl.dashscope-video':
    'Use a URL base da API (por exemplo, https://example.com/api/v1). o caminho de síntese de vídeo é adicionado automaticamente.',
  'auth.videoBaseUrl.openai-videos':
    'Use a URL base da API (por exemplo, https://example.com/v1), sem /videos.',
  'model.setVideo': 'Definir Modelo de Vídeo',
  'auth.purpose.image': 'Geração de imagem',
  'auth.purpose.voice': 'Transcrição de voz',
  'auth.purpose.realtime': 'Voz ao vivo',
  'auth.purpose.imageHint':
    'Use um endpoint HTTPS de geração de imagem compatível com DashScope ou MiniMax, sem consulta ou fragmento. Incluir este modelo mantém o modelo da sua conversa.',
  'auth.purpose.voiceHint':
    'Use Completar Conversação da OpenAI com qwen3-asr-flash, qwen3-asr-flash-realtime, fun-asr-realtime ou paraformer-realtime. Incluir este modelo mantém o modelo da sua conversa.',
  'model.setAdvisor': 'Definir Modelo do Conselheiro',
  'model.setImage': 'Definir Modelo de Imagem',
  'model.useMain': 'Usar modelo principal',
  'model.disabled': 'Desativado',
  'model.setVision': 'Definir Modelo de Visão',
  'model.switch': 'Alternar Modelo',
  'model.unknown': 'desconhecido',
  'resume.current': 'atual',
  'resume.activePrompt': 'prompt ativo',
  'resume.filter': 'Filtro',
  'resume.noMatch': (v) =>
    `Nenhuma sessão correspondente a "${v?.query ?? ''}"`,
  'resume.none': 'Nenhuma sessão para retomar',
  'resume.pressSearch': 'Pressione / para buscar',
  'resume.search': 'Buscar',
  'resume.title': 'Retomar Sessão',
  'parallelAgents.title': 'Agentes paralelos',
  'parallelAgents.done': (v) => `${v?.done ?? 0}/${v?.total ?? 0} concluídos`,
  'parallelAgents.failed': (v) => `${v?.count ?? 0} falhou`,
  'skills.actions': 'Ações de habilidade',
  'skills.disable': 'Desativar',
  'skills.disableInWorkspace': 'Desativar neste espaço de trabalho',
  'skills.disabled': 'Habilidade desativada.',
  'skills.enable': 'Ativar',
  'skills.enabled': 'Habilidade ativada.',
  'skills.install.action': 'Enviar',
  'skills.install.description':
    'Instale uma habilidade do GitHub, de uma pasta local ou de um arquivo ZIP.',
  'skills.install.archiveHelp': (v) =>
    `ZIP: ${v?.compressed ?? ''} MiB comprimido, ${v?.expanded ?? ''} MiB extraído, ${v?.entries ?? ''} entradas; raiz SKILL.md com até ${v?.manifest ?? ''} MiB. A instalação continua após o upload terminar.`,
  'skills.install.legacyHelp':
    'Até 64 MiB no total, 32 MiB por arquivo e 2000 arquivos.',
  'skills.install.legacyZipHelp':
    'ZIP de até 7.864.071 bytes; 64 MiB extraídos, 32 MiB por arquivo e 2000 arquivos.',
  'skills.install.error.archiveTooLarge': (v) =>
    `O arquivo ZIP excede o limite de ${v?.limit ?? ''} MiB comprimido.`,
  'skills.install.error.archivePackageTooLarge':
    'O arquivo excede 200 MiB extraídos, ou seu SKILL.md raiz excede 32 MiB.',
  'skills.install.error.archiveEntries':
    'O arquivo contém muitas entradas ZIP (máximo 4096, incluindo pastas e metadados ignorados).',
  'skills.install.error.zipUpgrade':
    'Este daemon aceita arquivos ZIP de até 7.864.071 bytes. Atualize o daemon para enviar arquivos maiores.',
  'skills.install.checkingResult': 'Verificando o resultado da instalação…',
  'skills.install.stillRunning':
    'A instalação ainda está em andamento. Verifique o resultado novamente; o arquivo não será enviado novamente.',
  'skills.install.resultUnknown':
    'O resultado da instalação não pôde ser confirmado. Verifique novamente; isso não significa que a instalação falhou.',
  'skills.install.notCommitted': 'Este arquivo não foi instalado.',
  'skills.install.recoveryRequired':
    'É necessária uma recuperação da instalação. Preserve os caminhos de recuperação mostrados abaixo.',
  'skills.install.checkResult': 'Verificar resultado',
  'skills.install.stopChecking': 'Parar verificação',
  'skills.install.stoppedChecking':
    'Verificação interrompida. Isso não cancela nem desfaz a instalação. Verifique o resultado antes de enviar novamente.',
  'skills.install.cancelRequest': 'Cancelar instalação',
  'skills.install.activationWarning': (v) =>
    `Instalado, mas a ativação em tempo de execução falhou: ${v?.detail ?? ''}`,
  'skills.install.error.authentication':
    'É necessária autenticação para enviar habilidades.',
  'skills.install.error.folderRequired': 'Informe um caminho de pasta.',
  'skills.install.error.githubRequired': 'Informe a URL do SKILL.md no GitHub.',
  'skills.install.error.invalidName':
    'Informe um nome como minha-habilidade usando apenas letras ASCII, números, pontos, underscores ou hífens.',
  'skills.install.error.manifestMissing':
    'O pacote deve conter um arquivo SKILL.md na raiz.',
  'skills.install.error.invalidPackage':
    'Corrija a estrutura do arquivo ou do pacote relatado e envie a habilidade novamente.',
  'skills.install.error.frontmatter':
    'Coloque o --- de abertura na primeira linha do SKILL.md (remule quaisquer linhas em branco no início) e adicione um --- de fechamento após os campos do YAML.',
  'skills.install.error.invalidManifest':
    'Abra o SKILL.md, corrija o campo relatado acima e envie o skill novamente.',
  'skills.install.error.nameMismatch':
    'Faça o nome do skill digitado corresponder ao nome no SKILL.md e envie o skill novamente.',
  'skills.install.error.unsafePath':
    'Use um diretório e arquivos de skill comuns em vez de links simbólicos, e verifique o caminho de instalação relatado.',
  'skills.install.error.packageTooLarge':
    'O skill excede o limite do instalador de 32 MiB por arquivo ou 64 MiB no total.',
  'skills.install.error.tooManyFiles':
    'O pacote do skill tem muitos arquivos (máximo 2000).',
  'skills.install.error.zipTooLarge':
    'O arquivo ZIP não pode exceder 7.864.071 bytes.',
  'skills.install.error.invalidFolder':
    'Insira uma pasta de skill local válida.',
  'skills.install.error.githubFailed':
    'Não foi possível baixar a habilidade do GitHub. Verifique a URL ou a autenticação e tente novamente.',
  'skills.install.error.invalidScope':
    'Escolha entre o local de instalação no espaço de trabalho ou global.',
  'skills.install.error.invalidSource':
    'O daemon não reconhece esta fonte de upload. Reinicie o daemon atualizado e tente novamente.',
  'skills.install.error.notFound':
    'A habilidade solicitada não foi encontrada.',
  'skills.install.error.nameRequired': 'Informe o nome da habilidade.',
  'skills.install.error.untrusted':
    'Confie neste espaço de trabalho antes de enviar habilidades.',
  'skills.install.failed': 'Falha ao enviar a habilidade.',
  'skills.install.folder': 'Pasta local',
  'skills.install.folderPath': 'Caminho da pasta',
  'skills.install.githubUrl': 'URL do SKILL.md',
  'skills.install.name': 'Nome da habilidade',
  'skills.install.scope': 'Instalar para',
  'skills.install.scope.global': 'Global',
  'skills.install.scope.workspace': 'Espaço de trabalho',
  'skills.install.selectZip': 'Selecione um arquivo ZIP.',
  'skills.install.title': 'Enviar habilidade',
  'skills.install.succeeded': (v) =>
    `Habilidade "${v?.['name'] ?? ''}" instalada com sucesso.`,
  'skills.install.zipSelected': (v) => `Selecionado: ${v?.['name'] ?? ''}`,
  'skills.delete.action': 'Excluir habilidade',
  'skills.delete.description': (v) =>
    `Excluir "${v?.['name'] ?? ''}" do disco? Isso não pode ser desfeito.`,
  'skills.delete.failed': 'Falha ao excluir a habilidade.',
  'skills.delete.succeeded': (v) =>
    `Habilidade "${v?.['name'] ?? ''}" excluída com sucesso.`,
  'skills.delete.title': 'Excluir habilidade?',
  'skills.empty': 'Nenhuma habilidade disponível.',
  'skills.count': (v) =>
    [
      `${v?.count ?? 0} habilidades`,
      ...(v?.enabled ? [`${v.enabled} ativadas`] : []),
      ...(v?.disabled ? [`${v.disabled} desativadas`] : []),
    ].join(', '),
  'skills.details': 'Detalhes da habilidade',
  'skills.extension': 'Extensão',
  'skills.filter.all': 'Todos',
  'skills.filter.bundled': 'Integradas',
  'skills.filter.extension': 'Extensões',
  'skills.filter.label': 'Filtrar habilidades por fonte',
  'skills.filter.project': 'Configurações do espaço de trabalho',
  'skills.filter.status.all': 'Todas',
  'skills.filter.status.disabled': 'Desativado',
  'skills.filter.status.enabled': 'Ativado',
  'skills.filter.status.label': 'Filtrar habilidades por status',
  'skills.filter.user': 'Configurações globais',
  'skills.hint': 'Dica',
  'skills.invocation': 'Invocação',
  'skills.level': 'Escopo',
  'skills.level.bundled': 'Empacotado',
  'skills.level.extension': 'Extensão',
  'skills.level.project': 'Projeto',
  'skills.level.user': 'Global',
  'skills.loading': 'Carregando habilidades...',
  'skills.manualReference': 'Referência manual',
  'skills.manualReferenceHint':
    'O modelo não pode descobrir essa habilidade automaticamente. Faça referência a ela manualmente.',
  'skills.model': 'Modelo',
  'skills.modelAccess': 'Acesso ao modelo',
  'skills.modelAccess.disabled': 'Não invocável pelo modelo',
  'skills.modelAccess.enabled': 'Invocável pelo modelo',
  'skills.modelInvocable': 'Modelo',
  'skills.noDescription': 'Sem descrição',
  'skills.noMatches': 'Nenhuma habilidade correspondente.',
  'skills.notToggleable': 'Esta habilidade não pode ser ativada ou desativada.',
  'skills.run': 'Habilidade de referência',
  'skills.search': 'Buscar habilidades…',
  'skills.settingUpdated': 'Configuração do espaço de trabalho atualizada.',
  'skills.settingUpdatedAvailabilityUnchanged':
    'Configuração do espaço de trabalho atualizada. A disponibilidade efetiva da habilidade não mudou.',
  'skills.settingUnchanged':
    'A habilidade já possui a configuração do espaço de trabalho solicitada; nenhuma configuração foi alterada.',
  'skills.status': 'Status',
  'skills.status.disabled': 'desativado',
  'skills.status.enabled': 'habilitado',
  'skills.toggleFailed': 'Falha ao atualizar a habilidade.',
  'skills.error.inactiveExtension':
    'Esta habilidade pertence a uma extensão inativa. Habilite a extensão primeiro.',
  'skills.toggleUnsupported':
    'O daemon conectado não suporta as ações de habilitar ou desabilitar habilidades.',
  'skills.title': 'Habilidades',
  'plugins.backToChat': 'Voltar para a conversa',
  'plugins.extensions': 'Extensões',
  'plugins.agents': 'Agentes',
  'plugins.mcp': 'MCP',
  'plugins.sections': 'Seções de plugins',
  'plugins.skills': 'Habilidades',
  'plugins.title': 'Plugins',
  'plugins.tools': 'Ferramentas',
  'stats.accepted': 'Aceitos:',
  'stats.agreementRate': 'Taxa de Concordância Geral:',
  'stats.api': 'API',
  'stats.apiTime': 'Tempo da API',
  'stats.avgDuration': 'Duração Média',
  'stats.avgLatency': 'Latência Média',
  'stats.cached': 'Em cache',
  'stats.cacheDesc':
    'de tokens de entrada foram servidos do cache, reduzindo custos.',
  'stats.calls': 'Chamadas',
  'stats.codeChanges': 'Alterações de Código',
  'stats.decisionSummary': 'Resumo da Decisão do Usuário',
  'stats.duration': 'Duração',
  'stats.errors': 'Erros',
  'stats.inputTokens': 'Tokens de Entrada',
  'stats.metric': 'Métrica',
  'stats.modelStats': 'Estatísticas do Modelo',
  'stats.modelTip':
    'Dica: Para uma divisão completa de tokens, execute /stats modelo.',
  'stats.modelUsage': 'Uso do Modelo',
  'stats.modified': 'Modificado:',
  'stats.noApiCalls': 'Nenhuma chamada de API foi feita nesta sessão.',
  'stats.noToolCalls': 'Nenhuma chamada de ferramenta foi feita nesta sessão.',
  'stats.outputTokens': 'Tokens de Saída',
  'stats.overview': 'Visão Geral da Sessão',
  'stats.performance': 'Desempenho',
  'stats.prompts': 'Prompts',
  'stats.rejected': 'Rejeitado:',
  'stats.reqs': 'Requisições',
  'stats.requests': 'Solicitações',
  'stats.savingsHighlight': 'Destaque de Economia:',
  'stats.successRate': 'Taxa de Sucesso',
  'stats.thoughts': 'Pensamentos',
  'stats.title': 'Estatísticas da Sessão',
  'stats.tokens': 'Tokens',
  'stats.toolCalls': 'Chamadas de Ferramenta',
  'stats.toolName': 'Nome da Ferramenta',
  'stats.toolStats': 'Estatísticas da Ferramenta',
  'stats.toolTime': 'Tempo da Ferramenta',
  'stats.total': 'Total',
  'stats.totalReviewed': 'Sugestões Revisadas no Total:',
  'stats.unavailable': 'O uso não está disponível para esta sessão.',
  'contextUsage.refresh': 'Atualizar',
  'contextUsage.remaining': 'Restante',
  'contextUsage.advanced': 'Avançado · uso por categoria',
  'contextUsage.snapshot': 'Instantâneo',
  'contextUsage.viewCurrent': 'Ver contexto atual',
  'contextUsage.compress': 'Comprimir contexto',
  'contextUsage.compressing': 'Comprimindo…',
  'contextUsage.compressed':
    'Compressão concluída. Uso do contexto atualizado.',
  'contextUsage.compressedUnknown':
    'Compressão concluída. Uso do contexto atualizado.',
  'managed.compression.unconfirmed':
    'A compressão não foi confirmada. Verifique seu status antes de continuar.',
  'managed.compression.recoveryBlocked':
    'A compressão está aguardando recuperação.',
  'managed.compression.confirm': 'Verificar status da compressão',
  'managed.compression.storage':
    'Não foi possível salvar o pedido de compressão. A compressão não foi iniciada.',
  'managed.compression.storageUpdate':
    'Não foi possível salvar o status mais recente da compressão. Verifique novamente após atualizar.',
  'managed.compression.conflict':
    'O contexto mudou. Revise seu estado mais recente e tente novamente.',
  'managed.compression.busy':
    'A sessão está ocupada. Aguarde até que ela fique inativa antes de comprimir.',
  'contextUsage.compressCancelled':
    'Cancelamento solicitado. Atualize para verificar o uso atual.',
  'contextUsage.compressInterrupted':
    'A conexão mudou durante a compressão. Atualize para verificar o uso atual.',
  'contextUsage.compressFailed':
    'Falha na compressão. Você pode tentar novamente.',
  'contextUsage.previewTruncated':
    'Este arquivo é grande; a prévia mostra apenas o início dele.',
  'contextUsage.compressRefreshFailed':
    'Compressão concluída, mas o uso não pôde ser atualizado. Use Atualizar para tentar novamente.',
  'contextUsage.compressUnavailable':
    'Exige uma sessão inativa e conectada com permissão para comprimir o contexto.',
  'contextCompression.result': (v) =>
    `Contexto compactado · ${v?.from ?? ''} → ${v?.to ?? ''} tokens`,
  'contextCompression.instructionsTruncated': (v) =>
    `As instruções de compressão foram truncadas para ${v?.max ?? ''} caracteres.`,
  'contextCompression.noop': 'Nenhuma compressão necessária.',
  'timelineDivider.model': (v) => `Modelo · ${v?.to ?? ''}`,
  'timelineDivider.modelTransition': (v) =>
    `Modelo · ${v?.from ?? ''} → ${v?.to ?? ''}`,
  'timelineDivider.modelPending': (v) => `Alternando modelo · ${v?.to ?? ''}…`,
  'timelineDivider.modelPendingTransition': (v) =>
    `Alternando modelo · ${v?.from ?? ''} → ${v?.to ?? ''}…`,
  'timelineDivider.thinkingEffort': (v) => `Pensando Esforço · ${v?.to ?? ''}`,
  'timelineDivider.thinkingEffortTransition': (v) =>
    `Pensando Esforço · ${v?.from ?? ''} → ${v?.to ?? ''}`,
  'timelineDivider.thinkingEffortPending': (v) =>
    `Atualizando Esforço de Pensamento · ${v?.to ?? ''}…`,
  'timelineDivider.thinkingEffortPendingTransition': (v) =>
    `Atualizando Esforço de Pensamento · ${v?.from ?? ''} → ${v?.to ?? ''}…`,
  'contextUsage.retry': 'Tentar novamente',
  'contextUsage.loadError': 'Falha ao carregar o uso do contexto.',
  'contextUsage.previousReading':
    'Não foi possível atualizar. Exibindo uma leitura anterior.',
  'contextUsage.unavailable':
    'O uso de contexto não está disponível para esta sessão.',
  'contextUsage.unknown':
    'O uso de contexto ainda não foi observado nesta sessão.',
  'contextUsage.accessibleUsage': (v) =>
    `${v?.used} de ${v?.total} tokens usados`,
  'contextUsage.viewInConversation':
    'Clique para ver o detalhamento na conversa.',
  'tokenUsage.total': 'Tokens totais',
  'tokenUsage.avgLatency': 'Latência média',
  'tokenUsage.firstToken': 'Primeiro token',
  'tokenUsage.generation': 'Geração',
  'tokenUsage.outputSpeed': 'Velocidade de saída',
  'tokenUsage.tokensPerSecond': (v) => `${v?.rate ?? ''} tok/s`,
  'tokenUsage.cachedDetail': (v) =>
    `Cache: ${v?.count ?? 0} (${v?.percent ?? '0,0'}%)`,
  'tokenUsage.input': 'Entrada',
  'tokenUsage.inputWithCacheRate': (v) =>
    `${v?.count ?? 0} (taxa de cache: ${v?.percent ?? '0,0'}%)`,
  'tokenUsage.loadError': 'Falha ao carregar o uso.',
  'tokenUsage.models': 'Por modelo',
  'tokenUsage.noData': 'Ainda não há chamadas de API nesta sessão.',
  'tokenUsage.open': 'Uso da sessão e tempo',
  'tokenUsage.output': 'Saída total',
  'tokenUsage.refresh': 'Atualizar',
  'tokenUsage.retry': 'Tentar novamente',
  'tokenUsage.agents': 'Por agente',
  'tokenUsage.mainAgent': 'Agente principal',
  'timeline.title': 'Linha do tempo',
  'timeline.start': 'Iniciar',
  'timeline.end': 'Terminar',
  'timeline.pin': 'Fixar para comparação',
  'timeline.zoom': 'Zoom para seleção',
  'timeline.reset': 'Redefinir',
  'timeline.selection': 'Seleção',
  'timeline.reference': 'Referência',
  'timeline.elapsed': 'Decorrido',
  'timeline.work': 'Trabalho acumulado',
  'timeline.wait': 'Esperar',
  'timeline.model': 'Modelo',
  'timeline.tool': 'Ferramenta',
  'timeline.agent': 'Agente',
  'timeline.gap': 'Nenhuma atividade registrada',
  'timeline.summary': (v) =>
    `${v?.spans ?? 0} se estende · ${v?.duration ?? ''}`,
  'timeline.backgroundMemory': (v) =>
    `Memória de segundo plano · ${v?.runs ?? 0} execuções · ${v?.spans ?? 0} intervalos`,
  'timeline.truncated':
    'A linha do tempo mostra apenas os intervalos de execução recentes.',
  'timeline.note':
    'O trabalho inclui tempos de modelo e ferramenta, incluindo chamadas paralelas e possíveis aprovações. Esperas explícitas contam uma vez e podem se sobrepor ao trabalho. Lacunas são desconhecidas.',
  'tokenUsage.thoughts': 'Raciocínio',
  'tokenUsage.title': 'Uso & Tempo',
  'tokenUsage.updatedAt': (v) => `Atualizado em ${v?.time ?? ''}`,
  'tokenUsage.successDetail': (v) =>
    String(v?.failed ?? '0') === '0'
      ? `Todas as ${v?.requests ?? 0} solicitações tiveram sucesso`
      : `${v?.failed} de ${v?.requests ?? 0} solicitações falharam`,
  'tokenUsage.totalTime': 'Tempo total',
  'tokenUsage.attributedTime': 'Tempo atribuído',
  'tokenUsage.tokens': 'Tokens',
  'tokenUsage.inputTotal': (v) => `Entrada: ${v?.count ?? 0}`,
  'tokenUsage.time': 'Tempo',
  'tokenUsage.performance': 'Modelos',
  'tokenUsage.timeTotal': (v) => `${v?.duration ?? ''} no total`,
  'tokenUsage.attributedTimeTotal': (v) => `${v?.duration ?? ''} atribuído`,
  'tokenUsage.tokenComposition': (v) =>
    `Entrada ${v?.input ?? 0} (taxa de cache: ${v?.percent ?? '0.0'}%) · Saída ${v?.output ?? 0}`,
  'tokenUsage.uncachedDetail': (v) => `Entrada não cacheada: ${v?.count ?? 0}`,
  'tokenUsage.unknownCacheInput': (v) =>
    `Entrada (cache indisponível): ${v?.count ?? 0}`,
  'tokenUsage.outputDetail': (v) =>
    `Saída: ${v?.count ?? 0} (raciocínio ${v?.thoughts ?? 0})`,
  'tokenUsage.rowCacheRate': (v) => `cache ${v?.percent ?? '0.0'}%`,
  'tokenUsage.timeComposition': (v) =>
    `API ${v?.api ?? '0,0'}% · Ferramentas ${v?.tools ?? '0,0'}%`,
  'tokenUsage.apiTime': (v) =>
    `API ${v?.duration ?? ''} · ${v?.percent ?? '0,0'}%`,
  'tokenUsage.toolTime': (v) =>
    `Ferramentas ${v?.duration ?? ''} · ${v?.percent ?? '0,0'}%`,
  'tokenUsage.apiRequests': (v) =>
    `API · ${v?.count ?? 0} ${String(v?.count) === '1' ? 'solicitação' : 'solicitações'}`,
  'tokenUsage.calls': (v) =>
    `${v?.count ?? 0} ${String(v?.count) === '1' ? 'chamada' : 'chamadas'}`,
  'tokenUsage.unsuccessfulCount': (v) => `${v?.count ?? 0} sem sucesso`,
  'tokenUsage.toolDetail': (v) =>
    `${v?.name ?? ''} · média ${v?.duration ?? ''} · ${v?.success ?? 0}/${v?.count ?? 0} com sucesso`,
  'tokenUsage.fullToolDetail': (v) =>
    `${v?.name ?? ''} · ${v?.duration ?? ''} média por chamada completa · ${v?.success ?? 0}/${v?.count ?? 0} com sucesso`,
  'tokenUsage.showMore': (v) =>
    `Ver mais ${v?.count ?? 0} · ${v?.duration ?? ''}`,
  'tokenUsage.showFewer': 'Ver menos',
  'tokenUsage.approvalTimeNote':
    'As durações das ferramentas incluem o tempo gasto aguardando aprovação.',
  'tokenUsage.executionOnlyTimeNote':
    'As durações das ferramentas medem apenas o tempo de execução e excluem esperas por aprovação.',
  'tokenUsage.toolTimingPartialNote':
    'O rastreamento de tempo das ferramentas cobre apenas parte das execuções de ferramentas registradas.',
  'tokenUsage.excludedTime': 'Tempo de ferramenta excluído',
  'tokenUsage.overlapTime': (v) => `Sobreposição: ${v?.duration ?? ''}`,
  'tokenUsage.unallocatedTime': (v) => `Não alocado: ${v?.duration ?? ''}`,
  'tokenUsage.overlapTimeNote':
    'O tempo sobreposto também aparece em chamadas de ferramentas aninhadas ou de API.',
  'tokenUsage.unallocatedTimeNote':
    'O tempo não alocado pode incluir trabalho já contabilizado em outro lugar ou trabalho ausente do total.',
  'tokenUsage.cached': 'Cache',
  'tokenUsage.speedDetails': 'Tendência de velocidade',
  'tokenUsage.cacheHit': 'Acerto de cache',
  'tokenUsage.modelCount': (v) =>
    `${v?.count ?? 0} ${String(v?.count) === '1' ? 'modelo' : 'modelos'}`,
  'tokenUsage.tools': 'Ferramentas',
  'tokenUsage.toolAverage': (v) => `média ${v?.duration ?? ''}`,
  'tokenUsage.timedRequests': (v) => `${v?.count ?? 0} solicitações em tempo`,
  'tokenUsage.trendWindow': (v) =>
    `mostrando os últimos ${Number(v?.count ?? 0).toLocaleString('en-US')} ${Number(v?.count) === 1 ? 'observação' : 'observações'}`,
  'tokenUsage.trendTitle': 'Velocidade ao longo do tempo',
  'tokenUsage.trendMode': 'Métrica de velocidade',
  'tokenUsage.trendSeconds': 'segundos',
  'tokenUsage.trendRange':
    'Intervalo de tempo encerrado no evento mais recente',
  'tokenUsage.trendAll': 'Todos',
  'tokenUsage.effective': 'Velocidade efetiva',
  'tokenUsage.generationSpeed': 'Velocidade de geração',
  'tokenUsage.previous': 'em relação à janela anterior',
  'tokenUsage.legacyTrend': 'Legado: apenas geração (≥100 ms).',
  'tokenUsage.timingLimit': (v) =>
    `O histórico de tempos pode estar incompleto (${v?.count ?? 0}/model). Não há comparação.`,
  'tokenUsage.failureLimit': (v) =>
    `O histórico de falhas pode estar incompleto (${v?.count ?? 0}/model).`,
  'tokenUsage.trendNote': (v) =>
    `${v?.count ?? 0} intervalos até o momento · janela de amostragem · × falhas · — sem dados`,
  'tokenUsage.trendTooltipHint':
    'Passar o mouse ou arrastar no gráfico para inspecionar um balde.',
  'tokenUsage.trendNoSamplesInBin': 'Nenhuma amostra neste intervalo.',
  'tokenUsage.trendFailure': (v) => `Falhou · ${v?.kind ?? ''}`,
  'tokenUsage.trendTtftOnly': (v) => `Primeiro token ${v?.ttft ?? ''}`,
  'tokenUsage.trendOutput': (v) =>
    `${v?.count ?? 0} tokens de saída em ${v?.duration ?? ''}`,
  'tokenUsage.speedSpread': (v) =>
    `p50 ${v?.p50 ?? ''} · p10–p90 ${v?.p10 ?? ''}–${v?.p90 ?? ''} tok/s`,
  'tokenUsage.failuresByKind': (v) => `Falhou: ${v?.kinds ?? ''}`,
  'tokenUsage.unknown': 'Indisponível',
  'tokenUsage.apiTimeOnly': 'Tempo da API',
  'tokenUsage.toolTimeUnavailable':
    'O tempo de ferramenta não está disponível neste backend.',
  'tokenUsage.allModels': 'Todos os modelos',
  'tokenUsage.otherModels': 'Outros modelos',
  'tokenUsage.otherTools': 'Outras ferramentas',
  'tokenUsage.timelineSetupQueue': 'Configuração e fila',
  'tokenUsage.timelineApprovalWait': 'Espera de aprovação',
  'tokenUsage.timelineModelHook': 'Chamada de gatilho',
  'tokenUsage.timelineModelCompression': 'Compressão de contexto',
  'tokenUsage.timelineChildAgent': 'Subagente',
  'tokenUsage.timelineWorkflow': 'Fluxo de trabalho',
  'tokenUsage.cachedDetailMeasured': (v) =>
    `Cache: ${v?.count ?? 0} (${v?.percent ?? '0,0'}% de ${v?.measured ?? 0})`,
  'tokenUsage.tokenCompositionPartialCache': (v) =>
    `Entrada ${v?.input ?? 0} (${v?.cached ?? 0} em cache de ${v?.measured ?? 0} medidos, ${v?.percent ?? '0,0'}%; ${v?.unknown ?? 0} cache indisponível) · Saída ${v?.output ?? 0}`,
  'tokenUsage.tokenCompositionNoCache': (v) =>
    `Entrada ${v?.input ?? 0} · Saída ${v?.output ?? 0}`,
  'tokenUsage.unavailable': 'O uso não está disponível para esta sessão.',
  'tokenUsage.bar.turns': (v) =>
    `${v?.count ?? 0} ${Number(v?.count) === 1 ? 'turno' : 'turnos'}`,
  'tokenUsage.bar.tokens': (v) => `${v?.count ?? 0} tok`,
  'tokenUsage.bar.cacheHit': (v) => `${v?.percent ?? 0}% acerto em cache`,
  'tokenUsage.bar.detailTokens': (v) =>
    `Total ${v?.total ?? 0} · Entrada ${v?.input ?? 0} (cache ${v?.cached ?? 0}) · Saída ${v?.output ?? 0}`,
  'tokenUsage.bar.speedRecentEffective': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Recentes ${v?.count ?? 0} ${Number(v?.count) === 1 ? 'principal solicitação' : 'principais solicitações'} (incl. TTFT): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedRecentGeneration': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Recent ${v?.count ?? 0} ${Number(v?.count) === 1 ? 'principal solicitação' : 'principais solicitações'} (somente geração): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedModelEffective': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Model cumulativo (incl. TTFT): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedModelGeneration': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Model cumulativo (apenas geração): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedGenDetail': (v) => `Geração ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedSessionAvg': (v) => `Média da sessão ${v?.speed ?? ''}`,
  'tokenUsage.history.title': 'Histórico ao vivo · 1 min',
  'tokenUsage.history.minutesSection': 'Por minuto',
  'tokenUsage.history.cache': 'Acerto em cache',
  'tokenUsage.history.context': 'Última entrada',
  'tokenUsage.history.avg': 'Média',
  'tokenUsage.history.requests': 'Chamadas',
  'tokenUsage.history.errors': 'Erros',
  'tokenUsage.history.tools': 'Ferramentas',
  'tokenUsage.history.turns': 'Vezes do usuário',
  'tokenUsage.history.slow': 'Mais lento',
  'tokenUsage.history.truncated': 'Dados antigos omitidos',
  'tokenUsage.history.retry': 'Reenviar',
  'tokenUsage.history.compression': 'Compressão',
  'tokenUsage.history.modelChange': 'Trocar modelo',
  'tokenUsage.history.jump': 'Ir para o turno',
  'composerCompression.ringCompressingShort': 'Comprimindo…',
  'composerCompression.ringCompressingLabel': 'Comprimindo contexto',
  'composerCompression.stripCompressing': 'Comprimindo contexto…',
  'composerCompression.cancel': 'Cancelar',
  'composerCompression.view': 'Visualizar',
  'composerCompression.completedComparison': (v) =>
    `Contexto comprimido: ${v?.from ?? ''}% → ${v?.to ?? ''}% (liberados ${v?.released ?? ''} tokens)`,
  'composerCompression.completedComparisonNoRelease': (v) =>
    `Contexto comprimido: ${v?.from ?? ''}% → ${v?.to ?? ''}%`,
  'composerCompression.completedFallback': 'Compressão de contexto concluída.',
  'composerCompression.noop': 'Nenhuma compressão necessária.',
  'composerCompression.failed': 'Compressão de contexto falhou.',
  'composerCompression.cancelled': 'Compressão de contexto cancelada.',
  'composerCompression.interrupted': 'Compressão de contexto foi interrompida.',
  'composerCompression.refreshFailed':
    'Compressão de contexto concluída, mas o uso não pôde ser atualizado.',
  'composerCompression.compactCompletedComparison': (v) =>
    `Comprimido ${v?.from ?? ''}% → ${v?.to ?? ''}% (-${v?.released ?? ''})`,
  'composerCompression.compactCompletedComparisonNoRelease': (v) =>
    `Comprimido ${v?.from ?? ''}% → ${v?.to ?? ''}%`,
  'composerCompression.compactCompletedFallback': 'Contexto comprimido',
  'composerCompression.compactNoop': 'Nenhuma compressão necessária',
  'composerCompression.compactFailed': 'Falha na compressão',
  'composerCompression.compactCancelled': 'Compressão cancelada',
  'composerCompression.compactInterrupted': 'Compressão interrompida',
  'composerCompression.compactRefreshFailed': 'Comprimido; falha ao atualizar',
  'composerCompression.retry': 'Tentar novamente',
  'composerCompression.viewDetails': 'Ver detalhes',
  'composerCompression.dismiss': 'Ignorar',
  'composerCompression.attachmentsUnsupported':
    'Remova anexos antes de /compress.',
  'local.compressArgumentHint': '[instruções de foco]',
  'contextCompressionModes.viewSnapshot': 'Ver captura de tela',
  'contextCompressionModes.addInstructions':
    '+ Adicionar instruções de foco (opcional)',
  'contextCompressionModes.hideInstructions': 'Esconder instruções de foco',
  'contextCompressionModes.instructionsLabel': 'Instruções de foco',
  'contextCompressionModes.instructionsPlaceholder':
    'Opcional: mencione o que o resumo deve manter, remover ou enfatizar',
  'contextCompressionModes.instructionsHint':
    'Enter para comprimir · Shift+Enter para uma nova linha',
  'contextCompressionModes.instructionsCounter': (v) =>
    `${v?.count ?? 0} / ${v?.max ?? MAX_COMPRESS_INSTRUCTIONS_CHARS}`,
  'contextCompressionModes.instructionsLimit': (v) =>
    `Alcançou o limite de ${v?.max ?? MAX_COMPRESS_INSTRUCTIONS_CHARS} caracteres.`,
  'contextCompressionModes.compressWithInstructions':
    'Comprimir com instruções',
  'channelEvents.title': 'Eventos do canal',
  'channelEvents.subtitle':
    'O que cada Canal fez: o que aceitou ou ignorou, o que publicou, como suas tarefas se moveram e como suas pesquisas foram.',
  'channelEvents.refresh': 'Atualizar',
  'channelEvents.filterChannel': 'Canal',
  'channelEvents.allChannels': 'Todos os canais',
  'channelEvents.filterType': 'Tipo',
  'channelEvents.filterResult': 'Resultado',
  'channelEvents.result.all': 'Todos os resultados',
  'channelEvents.result.failed': 'Falhou',
  'channelEvents.result.filtered': 'Filtrado',
  'channelEvents.result.pending': 'Pendente',
  'channelEvents.result.success': 'Concluído',
  'channelEvents.window': (v) =>
    `Os filtros de resultado se aplicam apenas aos eventos carregados (até ${v?.limit ?? 0}).`,
  'channelEvents.noMatch':
    'Nenhum resultado correspondente nos eventos carregados.',
  'channelEvents.truncatedEmpty': 'Nenhum evento nesta janela carregada.',
  'channelEvents.hint.sender':
    'Compare o ID do remetente com a lista de remetentes permitidos do canal.',
  'channelEvents.hint.groupSender':
    'Compare o ID do remetente com a lista de permitidos do grupo ou do repositório.',
  'channelEvents.hint.senderPolicy':
    'Verifique a política de remetentes e a lista de permitidos do canal.',
  'channelEvents.hint.group':
    'Verifique se o grupo está na lista de permitidos do canal.',
  'channelEvents.hint.policy':
    'Verifique as políticas de grupo e de mensagens diretas do canal.',
  'channelEvents.hint.bindings':
    'Verifique as vinculações de PR do daemon, o acesso às sessões e as credenciais dos trabalhadores.',
  'channelEvents.hint.pairing':
    'Revise o pedido de pareamento nas configurações do espaço de trabalho.',
  'channelEvents.hint.pairingPolicy':
    'Verifique a política de pareamento de grupos do canal; aprove o grupo nas configurações do espaço de trabalho ou mencione o bot para iniciar o pareamento.',
  'channelEvents.hint.preflight':
    'Verifique a lista de remetidos do canal, a política de grupos e as rotas de mensagem.',
  'channelEvents.hint.mention': 'Mencione o bot para acionar uma resposta.',
  'channelEvents.hint.boundWatch':
    'Certifique-se de que a sessão de revisão/verificação vinculada mantém uma observação ativa neste PR.',
  'channelEvents.hint.boundTargets':
    'Verifique as sessões vinculadas, os papéis, os modelos de ação, as observações ativas e as exclusões de autor deste PR.',
  'channelEvents.hint.commentWatch':
    'Se uma sessão vinculada autorou este comentário, esta exclusão é esperada; caso contrário, verifique as sessões vinculadas e as configurações de observação de comentários do PR.',
  'channelEvents.hint.route':
    'Verifique as rotas de mensagem configuradas no canal.',
  'channelEvents.hint.github':
    'Verifique os limites da API do GitHub, as permissões do repositório e os arquivos de estado local do canal.',
  'channelEvents.hint.localState':
    'Verifique o espaço em disco do daemon e os arquivos de estado local do canal.',
  'channelEvents.hint.deadLetter':
    'Verifique a sessão vinculada, os erros recentes de entrega e o log de carta morta do canal.',
  'channelEvents.hint.budget':
    'Espere o limite da API do GitHub resetar e, em seguida, verifique a próxima tentativa.',
  'channelEvents.hint.cursorAgedOut':
    'Faça uma varredura mais frequente neste repositório ou reduza sua fila para que os eventos sejam processados antes que o cursor expire.',
  'channelEvents.hint.repoFailed':
    'Verifique o acesso, a configuração e os detalhes de erro do repositório.',
  'channelEvents.hint.ambiguous':
    'Verifique o destino da resposta antes de tentar novamente.',
  'channelEvents.typeAll': 'Todos',
  'channelEvents.type.inbound': 'Entrada',
  'channelEvents.type.outbound': 'Saída',
  'channelEvents.type.task': 'Tarefa',
  'channelEvents.type.poll': 'Verificação',
  'channelEvents.outcome.accepted': 'Aceito',
  'channelEvents.outcome.skipped': 'Ignorado',
  'channelEvents.outcome.posted': 'Publicado',
  'channelEvents.outcome.suppressed': 'Suprimido',
  'channelEvents.outcome.posting': 'Publicando',
  'channelEvents.outcome.failed': 'Falhou',
  'channelEvents.outcome.failed_ambiguous': 'Falhou (pode ter enviado)',
  'channelEvents.outcome.repo_failed': 'Varredura do repositório falhou',
  'channelEvents.outcome.cursor_aged_out': 'Cursor expirado',
  'channelEvents.outcome.ok': 'OK',
  'channelEvents.outcome.degraded': 'Degradado',
  'channelEvents.outcome.recovered': 'Recuperado',
  'channelEvents.outcome.running': 'Em execução',
  'channelEvents.outcome.delivered': 'Entregue',
  'channelEvents.outcome.retired': 'Desativado',
  'channelEvents.outcome.reply_pending': 'Resposta pendente',
  'channelEvents.outcome.cancelled': 'Cancelado',
  'channelEvents.emptyTitle': 'Ainda não há eventos',
  'channelEvents.emptyDescription':
    'Os eventos aparecem assim que um Canal faz uma varredura, recebe uma mensagem ou publica uma resposta.',
  'channelEvents.errorTitle': 'Não foi possível carregar os eventos do Canal',
  'channelEvents.unavailable':
    'Os eventos do Canal exigem gerenciamento de Canal neste espaço de trabalho.',
  'channelEvents.truncated': 'Eventos mais antigos não são exibidos.',
  'channelEvents.loading': 'Carregando eventos…',
  'channelEvents.duration': (v) => `${v?.ms ?? 0} ms`,
  'channelEvents.notifications': (v) => `Notificações: ${v?.count ?? 0}`,
  'channelEvents.moreFiltered': (v) =>
    `${v?.count ?? 0} mais filtrados nesta enquete`,
  'channelEvents.session': (v) => `sessão ${v?.id ?? ''}`,
  'channelEvents.streak': (v) =>
    `Verificações consecutivas de vinculação: ${v?.count ?? 0}`,
  'channelEvents.sessions': (v) => `Sessões listadas: ${v?.count ?? 0}`,
  'channelEvents.budget': (v) =>
    `orçamento restante ${v?.remaining ?? 0}, reserva ${v?.reserve ?? 0}`,
  'channelEvents.openTarget': (v) => `Abrir ${v?.target ?? ''} no GitHub`,
  'channelEvents.openSession': 'Abrir sessão',
  'channelEvents.copySenderId': 'Copiar ID do remetente',
  'channelEvents.senderIdCopied': 'ID do remetente copiado',
  'trajectory.title': 'Trajetória',
  'trajectory.description': 'Ver tempo e tokens',
  'trajectory.turn': (v) => `Turno ${v?.index ?? 0}`,
  'trajectory.turnPartial': (v) => `Turno ${v?.index ?? 0} (continuação)`,
  'trajectory.turnSummary': (v) =>
    `${pluralPt(v?.requests, 'solicitação', 'solicitações')} · ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} · total do modelo principal ${v?.duration ?? ''}`,
  'trajectory.turnSummaryNoRequests': (v) =>
    `— · ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} · modelo principal total ${v?.duration ?? ''}`,
  'trajectory.request': 'Solicitação de modelo',
  'trajectory.requestFailed': 'Falha na solicitação',
  'trajectory.toolFailed': 'Falha na ferramenta',
  'trajectory.ttft': (v) => `Primeiro token ${v?.duration ?? ''}`,
  'trajectory.subagentRollup': (v) =>
    `agente subordinado ${pluralPt(v?.requests, 'solicitação', 'solicitações')} · ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} · ${v?.duration ?? ''}`,
  'trajectory.badge.user': 'você',
  'trajectory.badge.message': 'dizer',
  'trajectory.badge.thought': 'pensar',
  'trajectory.badge.tool': 'ferramenta',
  'trajectory.badge.subagent': 'sub',
  'trajectory.badge.shell': 'terminal',
  'trajectory.badge.permission': 'perguntar',
  'trajectory.badge.status': 'nota',
  'trajectory.badge.cancelled': 'parar',
  'trajectory.badge.other': 'outro',
  'trajectory.cancelled': 'Chamada pai cancelada',
  'trajectory.overview.label': (v) =>
    `Linha do tempo de ${pluralPt(v?.spans, 'registro cronometrado', 'registros cronometrados')}, ${v?.busy ?? ''} de atividade`,
  'trajectory.overview.busy': (v) => `${v?.duration ?? ''} ativo`,
  'trajectory.range.status': (v) =>
    `Registros visíveis ${v?.shown ?? 0} / registros na janela ${v?.total ?? 0} (incluindo contexto)`,
  'trajectory.collapsed': (v) => `${v?.count ?? 0} registros recolhidos`,
  'trajectory.expand': (v) => `Expandir ${v?.['name'] ?? ''}`,
  'trajectory.collapse': (v) => `Recolher ${v?.['name'] ?? ''}`,
  'trajectory.parentUnresolved': 'Chamada pai não localizada',
  'trajectory.contextRow': 'Contexto',
  'trajectory.inspector.hiddenByCollapse':
    'O grupo que contém este registro está recolhido.',
  'trajectory.reveal': 'Expandir e localizar',
  'trajectory.range.clear': 'Limpar seleção de tempo',
  'trajectory.range.empty':
    'Nenhum pedido ou ferramenta executou no período selecionado.',
  'trajectory.mode.clock': 'Tempo real, incluindo ocioso',
  'trajectory.clock.window': (v) =>
    `${v?.elapsed ?? ''} decorrido, ${v?.active ?? ''} ativo`,
  'trajectory.clock.label': (v) =>
    `Linha do tempo de ${v?.spans ?? 0} registros cronometrados ao longo de ${v?.elapsed ?? ''}, ${v?.active ?? ''} de atividade`,
  'trajectory.clock.status': 'Exibindo tempo real, incluindo ocioso',
  'trajectory.active.status': 'Exibindo apenas tempo ativo',
  'trajectory.zoom.in': 'Ampliar',
  'trajectory.zoom.out': 'Reduzir',
  'trajectory.zoom.reset': 'Mostrar toda a execução',
  'trajectory.zoom.window': (v) => `${v?.to ?? ''} de ${v?.busy ?? ''}`,
  'trajectory.zoom.aria': (v) =>
    `, ampliado para ${v?.from ?? ''}–${v?.to ?? ''}`,
  'trajectory.zoom.status': (v) =>
    `Exibindo ${v?.from ?? ''}–${v?.to ?? ''} de ${v?.busy ?? ''}`,
  'trajectory.range.aria': (v) =>
    `, ${v?.from ?? ''} a ${v?.to ?? ''} selecionado`,
  'trajectory.metric.elapsed.help':
    'Período decorrido: do início mais antigo registrado até o fim mais recente, incluindo lacunas; apenas registros plotados.',
  'trajectory.metric.active.help':
    'Cobertura ativa: tempo com pelo menos uma solicitação registrada ou ferramenta em execução. Tempo paralelo conta uma vez.',
  'trajectory.metric.main.help':
    'Total do modelo principal: soma das durações das solicitações do modelo na sessão principal, excluindo solicitações de subagentes e ferramentas. Tentativas falhas podem contar.',
  'trajectory.metric.missing.help':
    'Solicitações e ferramentas não plotadas permanecem na lista. Um travessão significa não registrado; zero é um zero medido.',
  'trajectory.unplotted': (v) =>
    `Não plotado: ${v?.starts ?? 0} sem início · ${v?.timing ?? 0} sem duração`,
  'trajectory.noStart':
    'Durações registradas não têm hora de início, então não é possível plotar barras.',
  'trajectory.refreshStale':
    'Atualização falhou; exibindo a última leitura bem-sucedida.',
  'trajectory.historyGap':
    'O histórico pode ter mudado enquanto estava desconectado. Atualize a janela mais recente para atualizar.',
  'trajectory.lifecycleIncomplete':
    'Detalhes do ciclo de vida podem estar incompletos ou fora do limite retido.',
  'trajectory.inspector.title': 'Detalhes do registro',
  'trajectory.inspector.close': 'Fechar detalhes',
  'trajectory.inspector.selectRecord':
    'Selecione um registro para inspecionar.',
  'trajectory.inspector.stale':
    'A janela do registro foi alterada. Selecione um registro novamente.',
  'trajectory.inspector.hiddenByRange':
    'Este registro está fora do intervalo selecionado.',
  'trajectory.inspector.model': 'Modelo',
  'trajectory.inspector.status': 'Status',
  'trajectory.inspector.permissionTitle': 'Título',
  'trajectory.inspector.permissionPending': 'pendente',
  'trajectory.inspector.executionId': 'ID da Execução',
  'trajectory.inspector.responseId': 'ID da resposta',
  'trajectory.inspector.promptId': 'ID do prompt',
  'trajectory.inspector.subagent': 'Subagente',
  'trajectory.inspector.parentCall': 'ID da chamada pai',
  'trajectory.inspector.duration': 'Duração',
  'trajectory.inspector.start': 'Início gravado',
  'trajectory.inspector.end': 'Término calculado',
  'trajectory.inspector.ttft': 'Primeiro token',
  'trajectory.inspector.invalidTtft':
    'O tempo do primeiro token registrado é inconsistente',
  'trajectory.inspector.tool': 'Ferramenta',
  'trajectory.inspector.callId': 'ID da chamada',
  'trajectory.inspector.kind': 'Tipo',
  'trajectory.inspector.images': 'Tipos de imagem',
  'trajectory.inspector.files': 'Arquivos',
  'trajectory.inspector.resourceLinks': 'Links de recursos',
  'trajectory.inspector.command': 'Comando',
  'trajectory.inspector.reason': 'Motivo',
  'trajectory.inspector.truncated': 'Conteúdo truncado',
  'trajectory.inspector.formatFailed':
    'Não foi possível formatar o campo gravado',
  'trajectory.inspector.expand': 'Mostrar mais',
  'trajectory.inspector.copied': 'Copiado',
  'trajectory.inspector.copyFailed': 'Não foi possível copiar o conteúdo',
  'trajectory.mode.group': 'Escala de tempo',
  'trajectory.mode.active': 'Tempo ativo, inativo removido',
  'trajectory.mode.active.short': 'Tempo ativo',
  'trajectory.mode.clock.short': 'Tempo real',
  'trajectory.legend.ttft': 'Primeira espera do token',
  'trajectory.legend.after': 'Após o primeiro token',
  'trajectory.legend.error': 'Falhou',
  'trajectory.overview.lane.requests': 'Solicitações do modelo',
  'trajectory.overview.lane.tools': 'Chamadas de ferramenta',
  'trajectory.overview.lane.subagents': 'Solicitações de subagente',
  'status.contextUsed': (v) =>
    `${v?.pct ?? '0,0'}% do espaço de trabalho utilizado`,
  'status.disconnected': 'Desconectado',
  'stream.cancel': 'esc para cancelar',
  'stream.cancelArmed': 'Pressione Esc novamente para parar',
  'stream.retryNow': 'Tentar novamente agora',
  'stream.retryStatus': (v) =>
    `Retentando ${v?.attempt ?? 0}/${v?.maxRetries ?? 0} · ${v?.remaining ?? '0s'}`,
  'stream.retryStatusTitle': (v) =>
    `Tentativa ${v?.attempt ?? 0} de ${v?.maxRetries ?? 0} em ${v?.remaining ?? '0s'} sendo reenviada`,
  'stream.duration': (v) => {
    const hours = Number(v?.hours ?? 0);
    const minutes = Number(v?.minutes ?? 0);
    const seconds = Number(v?.seconds ?? 0);
    const parts: string[] = [];
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0) parts.push(`${seconds}s`);
    return parts.length > 0 ? parts.join(' ') : '0s';
  },
  'stream.tokens': (v) => `${v?.count ?? 0} token`,
  'stream.tokensEstimate':
    'Tokens de saída estimados, derivados dos caracteres transmitidos; inclui argumentos de ferramentas e uso de subagentes.',
  'theme.current': (v) => `atual: ${v?.theme ?? ''}`,
  'theme.auto': 'Automático',
  'theme.dark': 'Escuro',
  'theme.dark.desc': 'Pele escura no estilo terminal.',
  'theme.light': 'Clara',
  'theme.light.desc': 'Peja clara no estilo terminal.',
  'theme.title': 'Tema',
  'todo.allDone': 'Todas as tarefas concluídas',
  'todo.collapse': 'Recolher lista de tarefas',
  'todo.completedAbove': (v) => `✓ ${v?.count ?? 0} concluídas`,
  'todo.detail.api': 'API',
  'todo.detail.cached': 'Em cache',
  'todo.detail.end': 'Concluir',
  'todo.detail.hide': 'Ocultar detalhe da tarefa',
  'todo.detail.input': 'Entrada',
  'todo.detail.noResources':
    'O uso de token e tempo não foi registrado para esta tarefa.',
  'todo.detail.output': 'Saída',
  'todo.detail.sectionSpent': 'Tempo gasto',
  'todo.detail.sectionTime': 'Tempo',
  'todo.detail.sectionTokens': 'Tokens',
  'todo.detail.show': 'Detalhes da tarefa',
  'todo.detail.start': 'Iniciar',
  'todo.detail.tool': 'Ferramenta',
  'todo.expand': 'Expandir lista de tarefas',
  'todo.more': (v) => `... ${v?.count ?? 0} mais`,
  'todo.moreAbove': (v) => `... ${v?.count ?? 0} anteriores`,
  'todo.showLess': 'Mostrar menos',
  'todo.stepProgress': (v) => `Etapa ${v?.current ?? 0} / ${v?.total ?? 0}`,
  'todo.stepFraction': (v) => `${v?.current ?? 0} / ${v?.total ?? 0}`,
  'todo.title': 'Tarefas atuais',
  'planExecution.dialogTitle': 'Plano & tarefas',
  'planExecution.title': 'Execução do plano',
  'planExecution.overview': 'Visão geral do fluxo de trabalho',
  'planExecution.overallProgress': 'Progresso geral',
  'planExecution.stepsCompleted': 'Etapas concluídas',
  'planExecution.activeAgents': 'Agentes ativos',
  'planExecution.needsAttention': 'Precisa de atenção',
  'planExecution.stepDetails': 'Detalhes da etapa',
  'planExecution.subagents': 'Subagentes',
  'planExecution.noSubagents':
    'Nenhum agente foi vinculado a esta etapa ainda.',
  'planExecution.openDetails': 'Ver detalhes do subagente',
  'planExecution.currentActivity': 'Atividade atual:',
  'planExecution.toolCalls': (v) => `${v?.count ?? 0} chamadas de ferramenta`,
  'planExecution.tokens': (v) => `${v?.count ?? 0} tokens`,
  'planExecution.view': 'Ver execução do plano',
  'planExecution.dependsOn': 'Depende de:',
  'planExecution.unblocks': 'Desbloqueia:',
  'planExecution.unassigned': 'Execuções não atribuídas',
  'planExecution.attention': 'Precisa de atenção',
  'planExecution.agentCount': (v) =>
    `${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'agente' : 'agentes'}`,
  'planExecution.status.running': 'Em execução',
  'planExecution.status.paused': 'Pausado',
  'planExecution.status.completed': 'Concluído',
  'planExecution.status.blocked': 'Bloqueado',
  'planExecution.status.in_progress': 'Em andamento',
  'planExecution.status.ready': 'Pronto',
  'planExecution.edgesHidden': (v) =>
    `Muitas dependências para exibir (${v?.count ?? 0}). Cada etapa lista do que depende em vez disso.`,
  'workflow.chatTitle': 'Conversa',
  'workflow.title': 'Fluxo de trabalho',
  'workflow.inspector.summary': 'Progresso do fluxo',
  'workflow.inspector.selectedStep': 'Etapa selecionada',
  'workflow.inspector.allSteps': 'Etapas',
  'workflow.inspector.recentActivity': 'Atividade recente do agente',
  'workflow.inspector.expandGraph': 'Expandir gráfico de dependências',
  'workflow.inspector.graphCanvas': 'Gráfico de dependências',
  'workflow.inspector.canvasHint':
    'Selecione um nó do gráfico para inspecionar suas dependências e as execuções do Agent aqui.',
  'workflow.inspector.activeAgents': (v) => `Agentes ativos: ${v?.count ?? 0}`,
  'workflow.inspector.attentionCount': (v) =>
    `${v?.count ?? 0} precisam de atenção`,
  'workflow.planReview.title': 'Planejar e Revisar',
  'workflow.planReview.question': 'Confirme o plano e inicie a colaboração?',
  'workflow.planReview.confirm': 'Confirmar e iniciar',
  'workflow.planReview.continuePlanning': 'Continuar planejando',
  'workflow.empty.title':
    'Esta sessão ainda não tem um fluxo de trabalho estruturado.',
  'workflow.empty.copy':
    'Volte ao Chat, entre em Planejar e Revisar, e peça por Todos com IDs estáveis e dependências.',
  'workflow.empty.action': 'Volte ao Chat e crie um plano.',
  'workflow.tabs.attention': 'Precisa de atenção.',
  'workflow.connection.connected': 'Daemon conectado.',
  'workflow.connection.reconnecting': 'Daemon reconectando.',
  'workflow.session.defaultTitle': 'Fluxo de Trabalho da Sessão Atual.',
  'workflow.session.workspace': 'espaço de trabalho',
  'workflow.dependencies.upstream': 'Depende de',
  'workflow.dependencies.none': 'Nenhum',
  'workflow.dependencies.unblocks': 'Desbloqueia',
  'workflow.dependencies.noDownstream': 'Nenhuma etapa posterior',
  'workflow.activity.empty':
    'Nenhuma execução de Agente está vinculada a uma Tarefa ainda.',
  'workflow.activity.showAll': (v) => `Ver todos ${v?.count ?? 0} execuções`,
  'workflow.deliverables.title': 'Entregáveis da sessão',
  'workflow.deliverables.none': 'Nenhum artefato foi publicado ainda',
  'workflow.status.running': 'Em execução',
  'workflow.status.paused': 'Suspensa',
  'workflow.status.completed': 'Concluída',
  'workflow.status.failed': 'Falhou',
  'workflow.status.cancelled': 'Cancelada',
  'workflow.task.completed': 'Concluída',
  'workflow.task.attention': 'Precisa de atenção',
  'workflow.task.running': 'Colaboração em execução',
  'workflow.task.waitingExecution': 'Aguardando execução',
  'planExecution.locateCurrent': 'Localizar etapa atual',
  'status.mode': 'Modo de aprovação',
  'chat.scrollToBottom': 'Rolar para baixo',
  'chatHeader.toggleEnvironment': 'Alternar informações do ambiente',
  'chatHeader.backToParentSession': (v) =>
    `Voltar para a sessão pai: ${v?.['name'] ?? ''}`,
  'chatHeader.toggleRightPanel': 'Alternar painel da direita',
  'chatHeader.openArtifacts': (v) => `Artefatos (${v?.count ?? 0})`,
  'chatHeader.openScheduledTasks': (v) =>
    `Tarefas agendadas (${v?.count ?? 0})`,
  'chatHeader.scheduledTasksPaused': (v) =>
    `Tarefas agendadas (${v?.count ?? 0}, pausadas)`,
  'environment.scheduledTasks': 'Tarefas agendadas',
  'environment.scheduledTasks.scopeDurable': 'Permanente',
  'environment.scheduledTasks.scopeSession': 'Sessão',
  'environment.scheduledTasks.scopeWakeup': 'Loop',
  'environment.scheduledTasks.statusActive': 'Ativo',
  'environment.scheduledTasks.statusPaused': 'Pausado',
  'environment.scheduledTasks.nextRun': (v) => `Próximo em ${v?.when ?? ''}`,
  'environment.scheduledTasks.stop': 'Parar',
  'environment.scheduledTasks.viewAll': 'Gerenciar todos',
  'scheduledTasks.durableHistoricalSnapshot':
    'Esta é uma tarefa agendada durável. Exibindo seu snapshot de criação porque o status ao vivo não está disponível.',
  'scheduledTasks.sessionScopedActive':
    'Ativa nesta sessão. Parar cancela as execuções futuras imediatamente.',
  'scheduledTasks.sessionScopedPaused':
    'Parada nesta sessão. Parar remove o restante da programação.',
  'scheduledTasks.sessionScopedCancelled':
    'Esta tarefa agendada com escopo de sessão não está mais ativa.',
  'scheduledTasks.stopSessionTask': 'Parar tarefa',
  'scheduledTasks.error.cancelFailed': 'Falha ao cancelar a tarefa agendada',
  'tasks.pill.scheduled': (v) =>
    `${v?.count ?? 0} ${(v?.count ?? 0) === 1 ? 'tarefa agendada' : 'tarefas agendadas'}`,
  'environment.title': 'Ambiente',
  'environment.changes': 'Alterações',
  'environment.changeCount': (v) => `${v?.count ?? 0} alterado`,
  'environment.clean': 'Limpo',
  'environment.workspace': 'Espaço de trabalho',
  'environment.branch': 'Ramo',
  'environment.history': 'Histórico de commits',
  'environment.agents': 'Subagentes',
  'environment.unnamedAgent': (v) => `Agente (${v?.index ?? 0})`,
  'environment.subSessions': 'Subsessões',
  'workflow.open': 'Fluxo de trabalho do agente',
  'workflow.mainAgent': 'Agente principal',
  'workflow.empty': 'Nenhum subagente neste fluxo de trabalho',
  'workflow.loadFailed': 'Falha ao carregar o fluxo de trabalho do agente',
  'environment.unavailable': 'Indisponível',
  'sources.title': 'Fontes',
  'sources.count': (v) =>
    `${v?.count ?? 0} ${(v?.count ?? 0) === 1 ? 'fonte' : 'fontes'}`,
  'sources.currentTurn': 'Fontes desta rodada',
  'sources.add': 'Adicionar fonte',
  'sources.empty': 'Adicione arquivos ou links de referência.',
  'sources.explanation':
    'Adicionar uma referência não envia o conteúdo dela ao assistente.',
  'sources.remove': 'Remover fonte',
  'sources.open': 'Abrir fonte',
  'sources.viewAll': 'Ver tudo',
  'sources.type': 'Tipo de referência',
  'sources.workspaceFile': 'Arquivo do espaço de trabalho',
  'sources.link': 'Link',
  'sources.location': 'Caminho ou link',
  'sources.name': 'Título (opcional)',
  'sources.description': 'Descrição (opcional)',
  'sources.registrationFailed':
    'Mensagem enviada; alguns detalhes da fonte não puderam ser salvos',
  'sources.attachmentsLoadFailed': (v) =>
    `Falha ao carregar os arquivos enviados: ${v?.error ?? 'Erro desconhecido'}`,
  'sources.openOriginal': 'Abrir original',
  'sources.openSession': 'Abrir sessão',
  'sources.displayOnly': 'Exibir apenas',
  'sources.details': 'Detalhes da fonte',
  'sources.unavailable':
    'Esta referência não está mais disponível neste espaço de trabalho.',
  'environment.attachments': 'Anexos',
  'environment.artifacts': 'Artefatos',
  'environment.artifactsEmpty':
    'Os artefatos gerados nesta sessão aparecerão aqui.',
  'rightPanel.attachmentLoadFailed': (v) =>
    `Falha ao carregar anexo: ${v?.error ?? 'Erro desconhecido'}`,
  'rightPanel.savedContentUnavailable':
    'O conteúdo salvo do painel não está disponível',
  'rightPanel.restoreFailed': (v) =>
    `Falha ao restaurar o painel: ${v?.error ?? 'Erro desconhecido'}`,
  'userMessage.showMore': 'Mostrar mais',
  'userMessage.showLess': 'Recolher',
  'userMessage.automatic.title': 'Disparo automático',
  'userMessage.retrySend': 'Reenviar',
  'userMessage.retryUncertain':
    'Pode não ter sido enviado — clique para reenviar',
  'userMessage.deliveryUncertain':
    'A mensagem pode não ter sido enviada. Clique ! para reenviar.',
  'userMessage.edit': 'Editar mensagem',
  'message.moreActions': 'Mais ações de mensagem',
  'messageDelete.commandFailed': 'Comando falhou.',
  'messageDelete.entry': 'Excluir mensagens',
  'messageDelete.selected': (vars) =>
    `${pluralPt(vars?.['count'], 'grupo', 'grupos')} selecionado`,
  'messageDelete.delete': 'Excluir selecionados',
  'messageDelete.confirm': 'Excluir permanentemente',
  'messageDelete.confirmTitle': (vars) =>
    `Excluir ${pluralPt(vars?.['count'], 'grupo de mensagens', 'grupos de mensagens')}?`,
  'messageDelete.confirmDescription':
    'Isso exclui permanentemente as mensagens originais selecionadas do histórico. Resumos existentes, efeitos de comandos e arquivos de projeto são preservados. Informações já incluídas em um resumo ainda podem influenciar respostas futuras.',
  'messageDelete.selectGroup': 'Selecionar grupo de mensagens',
  'messageDelete.processing': 'Processando…',
  'messageDelete.failed':
    'Não foi possível excluir as mensagens. Recarregue e tente novamente.',
  'messageDelete.unsupported':
    'Excluir mensagens salvas não é suportado nesta sessão.',
  'messageDelete.conflict':
    'O histórico da sessão foi alterado. Selecione as mensagens novamente antes de excluir.',
  'messageDelete.reopenRequired':
    'As mensagens foram excluídas. Reabra esta sessão antes de enviar outra mensagem.',
  'messageDelete.busy':
    'A sessão está processando uma resposta. Tente novamente quando terminar.',
  'messageDelete.invalidHistory':
    'Este histórico não possui identidades confiáveis necessárias para excluir com segurança as mensagens selecionadas.',
  'messageDelete.unavailable':
    'Esta mensagem não pode ser associada com segurança ao seu histórico salvo. Recarregue e tente novamente.',
  'messageDelete.reloadFailed':
    'As mensagens foram excluídas, mas o histórico não pôde ser recarregado. Recarregue a sessão para atualizar as mensagens restantes.',
  'timeline.bookmarked': 'Marcado',
  'timeline.addBookmark': 'Adicionar marcação',
  'timeline.removeBookmark': 'Remover anotação',
  'timeline.bookmarkToggle': 'Anotação',
  'timeline.bookmarkAdded': 'Anotação adicionada',
  'timeline.bookmarkRemoved': 'Anotação removida',
  'timeline.bookmarkUpdateFailed':
    'Falha ao atualizar a anotação. Tente novamente.',
  'timeline.bookmarksCount': (v) => {
    const count = v?.['count'] ?? 0;
    return `${count} ${count === 1 ? 'anotação' : 'anotações'}`;
  },
  'timeline.filterBookmarks': 'Mostrar apenas as voltas marcadas',
  'timeline.showAllTurns': 'Mostrar todas as voltas',
  'replyQuote.action': 'Citar',
  'replyQuote.jumpToSource': (v) =>
    v?.preview
      ? `Ir para a resposta citada: ${v.preview}`
      : 'Ir para a resposta citada',
  'replyQuote.remove': 'Remover citação',
  'replyQuote.limitReached': (v) =>
    `Até ${v?.max ?? 10} citações por mensagem.`,
  'replyQuote.promptTooLong': (v) =>
    `Mensagem com aspas está muito longa (${v?.current ?? ''}/${v?.max ?? ''} caracteres). Remova uma aspa ou encurte sua mensagem.`,
  'replyQuote.sourceUnavailable':
    'A mensagem citada não está no transcrito carregado.',
  'userMessage.editSubmit': 'Enviar',
  'userMessage.editSending': 'Enviando…',
  'userMessage.editBusy': 'Espere a volta atual terminar antes de editar.',
  'userMessage.editStale':
    'A mensagem foi alterada. Reabra o editor e tente novamente.',
  'userMessage.editAttachmentUnavailable':
    'Um anexo não está disponível. A mensagem não foi retrocedida.',
  'userMessage.editSyncFailed':
    'Não foi possível confirmar o retrocesso. Sua edição será mantida enquanto aguarda a sincronização.',
  'userMessage.editFailed': (v) =>
    `Não foi possível reenviar a mensagem editada: ${v?.reason ?? ''}`,
  'turn.processed': 'Processado',
  'turn.processing': 'Processando',
  'turn.collapse': 'Colapsar etapas',
  'turn.expand': 'Expandir etapas',
  'turn.cached': 'em cache',
  'turn.executionSteps': (v) => {
    const n = v?.count ?? 0;
    return `Etapas: ${n}`;
  },
  'turn.toolCalls': (v) => {
    const n = v?.count ?? 0;
    return `Chamadas de ferramenta: ${n}`;
  },
  'turn.thinkingCount': (v) => {
    const n = v?.count ?? 0;
    return `Pensamentos: ${n}`;
  },
  'turn.stopped': 'Você cancelou esta solicitação',
  'turn.stoppedAfter': (v) =>
    `Você cancelou esta solicitação após ${v?.duration ?? '0s'}`,
  'turn.stoppedNeutral': 'Solicitação interrompida',
  'turn.stoppedNeutralAfter': (v) =>
    `Solicitação interrompida após ${v?.duration ?? '0s'}`,
  'turn.stoppedPermissionTimeout':
    'Tempo esgotado aguardando aprovação; solicitação interrompida',
  'turn.stoppedPermissionTimeoutAfter': (v) =>
    `Tempo esgotado aguardando aprovação; solicitação interrompida após ${v?.duration ?? '0s'}`,
  'turn.stoppedQuestionTimeout':
    'Tempo esgotado aguardando sua resposta; solicitação interrompida',
  'turn.stoppedQuestionTimeoutAfter': (v) =>
    `Tempo esgotado aguardando sua resposta; solicitação interrompida após ${v?.duration ?? '0s'}`,
  'message.renderError': 'Esta mensagem não pôde ser exibida.',
  'tasks.title': 'Tarefas de segundo plano',
  'tasks.video': 'Vídeo',
  'tasks.lastFrame': 'Último quadro',
  'tasks.submitting': 'Enviando',
  'tasks.submission_unknown': 'Rastreamento inativo · Verifique o provedor',
  'tasks.queued': 'Fila de espera',
  'tasks.downloading': 'Baixando',
  'tasks.partial': 'Parcial',
  'tasks.download_failed': 'Falha ao baixar',
  'tasks.publishing': 'Registrando arquivos',
  'tasks.unavailable': 'Indisponível',
  'tasks.pending': 'Pendente',
  'tasks.saved': 'Salvo',
  'tasks.registered': 'Registrado',
  'tasks.retryDownloadFailed': 'Não foi possível repetir a baixa.',
  'tasks.retryDownload': 'Reenviar download',
  'tasks.empty': 'Nenhuma tarefa em execução no momento',
  'tasks.refreshStale':
    'O status da tarefa pode estar desatualizado; reconectando...',
  'tasks.cancelFailed': 'Falha ao cancelar a tarefa',
  'tasks.alreadyStopped': 'A tarefa já foi interrompida',
  'tasks.moreAbove': (v) => `^ ${v?.count ?? 0} mais acima`,
  'tasks.moreBelow': (v) => `v ${v?.count ?? 0} mais abaixo`,
  'tasks.running': 'Em execução',
  'tasks.pausing': 'Pausado',
  'tasks.completed': 'Concluído',
  'tasks.failed': 'Falhou',
  'tasks.cancelled': 'Parado',
  'tasks.paused': 'Pausado',
  'tasks.starting': 'Iniciando',
  'tasks.kind.shell': 'Concha',
  'tasks.kind.monitor': 'Monitoramento',
  'tasks.kind.mcpEvents': 'Eventos MCP',
  'tasks.kind.workflow': 'Fluxo de trabalho',
  'workflow.graph.waiting': 'Aguardando o primeiro agente ser atribuído…',
  'workflow.graph.notRecorded':
    'Nenhum grafo de execução foi salvo para esta execução.',
  'workflow.inline.loading':
    'Carregando execução do fluxo de trabalho ao vivo…',
  'workflow.inline.unavailable':
    'Esta execução do fluxo de trabalho não está mais disponível na sessão atual.',
  'workflow.graph.omitted': (v) =>
    `Grafo limitado por desempenho: ${v?.lanes ?? 0} fases, ${v?.nodes ?? 0} agentes e ${v?.edges ?? 0} conexões omitidos.`,
  'workflow.noPhase': 'Nenhuma fase',
  'workflow.phase.notStarted': 'Não iniciado',
  'workflow.dispatchCount': (v) => `Envios: ${v?.count ?? 0}`,
  'workflow.selectedDispatch': 'Dispatch selecionado',
  'workflow.dependencies': 'Depende de',
  'workflow.action.pause': 'Pausar',
  'workflow.action.resume': 'Retomar',
  'workflow.action.retry': 'Reexecutar caminho falhado',
  'workflow.action.rerun': 'Reexecutar tudo',
  'workflow.action.unavailable':
    'O estado do fluxo de trabalho mudou antes da ação.',
  'workflow.action.argsUnavailable':
    'Não reiniciado: seu histórico não possui os argumentos com que foi iniciado.',
  'workflow.action.failed': 'Não foi possível atualizar o fluxo de trabalho.',
  'workflow.history.retry': (v) =>
    `Tentativa repetida a partir de ${v?.runId ?? ''}`,
  'workflow.history.rerun': (v) =>
    `Executar novamente a partir de ${v?.runId ?? ''}`,
  'workflow.history.cached': (v) => `${v?.count ?? 0} em cache`,
  'workflow.history.saved': (v) => `${v?.count ?? 0} execuções salvas`,
  'workflow.history.restored': 'Execução salva',
  'workflow.history.showRuns': (v) => `Executar histórico (${v?.count ?? 0})`,
  'workflow.history.hideRuns': 'Ocultar histórico',
  'workflow.history.filter': 'Filtrar execuções',
  'workflow.history.filterAll': 'Todos os status',
  'workflow.history.visibleCount': (v) =>
    `${v?.count ?? 0} de ${v?.total ?? 0}`,
  'workflow.history.filterEmpty':
    'Nenhuma execução salva corresponde a este filtro.',
  'workflow.history.exportVisible': 'Exportar visíveis',
  'workflow.history.delete': 'Excluir',
  'workflow.history.deleteSaved': 'Excluir execução salva',
  'workflow.history.confirmDelete': 'Confirmar exclusão',
  'workflow.history.deleteUnavailable':
    'A execução salva não está mais disponível.',
  'workflow.history.deleteFailed': 'Não foi possível excluir a execução salva.',
  'workflow.history.compareRun': (v) => `Comparar execução ${v?.runId ?? ''}`,
  'workflow.history.compare': 'Comparar execuções',
  'workflow.history.hideComparison': 'Ocultar comparação',
  'workflow.history.source': 'Execução de origem',
  'workflow.history.compared': 'Execução anterior',
  'workflow.history.current': 'Execução atual',
  'workflow.history.status': 'Status',
  'workflow.history.agents': 'Agentes',
  'workflow.approvalNeeded': 'Aprovação necessária',
  'workflow.respondInChat': 'Responder no chat',
  'workflow.metric.agents': 'agentes',
  'workflow.metric.running': 'em execução',
  'workflow.metric.queued': 'Fila',
  'workflow.metric.tokens': 'tokens',
  'workflow.dispatch.queued': 'Enfileirado',
  'workflow.dispatch.running': 'Em execução',
  'workflow.dispatch.completed': 'Concluído',
  'workflow.dispatch.failed': 'Falhou',
  'workflow.dispatch.cancelled': 'Cancelado',
  'workflow.dispatch.cached': 'Em cache',
  'tasks.action.stop': 'Parar',
  'tasks.action.abandon': 'Abandonar',
  'tasks.action.confirmStop': 'Confirmar parada',
  'tasks.action.confirmAbandon': 'Confirmar abandono',
  'tasks.action.confirmHint': 'Isso encerrará a rodada bloqueante.',
  'tasks.pill.agent': (v) => `${v?.count ?? 0} agente local`,
  'tasks.pill.agents': (v) => `${v?.count ?? 0} agentes locais`,
  'tasks.pill.session': (v) => `${v?.count ?? 0} outra sessão`,
  'tasks.pill.sessions': (v) => `${v?.count ?? 0} outras sessões`,
  'tasks.pill.sessionWaiting': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'a sessão precisa' : 'as sessões precisam'} sua resposta`,
  'tasks.waitingForInput': 'Precisa da sua resposta',
  'tasks.pill.monitor': (v) => `${v?.count ?? 0} monitor`,
  'tasks.pill.monitors': (v) => `${v?.count ?? 0} monitores`,
  'tasks.pill.shell': (v) => `${v?.count ?? 0} shell`,
  'tasks.pill.shells': (v) => `${v?.count ?? 0} conchas`,
  'tasks.pill.workflow': (v) => `${v?.count ?? 0} fluxo de trabalho`,
  'tasks.pill.workflows': (v) => `${v?.count ?? 0} fluxos de trabalho`,
  'tasks.explain.tooltip': 'Explique o que esta tarefa está fazendo',
  'tasks.explain.aria': (v) => `Explique a tarefa: ${v?.label ?? ''}`,
  'tasks.explain.display': (v) =>
    `Explique o que esta tarefa está fazendo: ${v?.label ?? ''}`,
  'tasks.explain.question': (v) =>
    `Esta sessão tem uma tarefa em segundo plano. Usando o contexto da conversa e os fatos da tarefa abaixo, explique o que esta tarefa está fazendo e por que foi iniciada. Responda concisamente em 2-4 frases.

Fatos da tarefa:
${v?.facts ?? ''}`,
  'tasks.confirmStop':
    'x novamente para confirmar a parada · encerra a rodada bloqueante',
  'tasks.shortcut.select': '↑/↓ selecionar',
  'tasks.shortcut.view': 'Ver',
  'tasks.shortcut.stop': 'x parar',
  'tasks.shortcut.abandon': 'x desistir',
  'tasks.shortcut.listClose': '←/Esc fechar',
  'tasks.shortcut.detailBack': '← voltar',
  'tasks.shortcut.detailClose': 'Esc/Enter/Espaço fechar',
  'tasks.shortcut.close': 'Esc fechar',
  'tasks.shortcut.cancelConfirm': 'Cancelar com Esc',
  'tasks.detail.workingDir': 'Diretório de trabalho',
  'tasks.detail.outputFile': 'Arquivo de saída',
  'tasks.detail.startedAt': 'Iniciado',
  'tasks.detail.endedAt': 'Terminado',
  'tasks.detail.totalDuration': 'Duração total',
  'tasks.detail.residentMemory': 'Memória residente',
  'tasks.detail.output': 'Saída',
  'tasks.detail.outputSize': (v) => `: ${v?.size ?? ''}`,
  'tasks.detail.outputEmpty': 'Ainda não há saída',
  'tasks.detail.outputNone': 'Não há saída',
  'tasks.detail.runtimeUnavailable':
    'Os detalhes da tarefa não estão mais disponíveis',
  'tasks.detail.outputPartial':
    'A saída está disponível, mas os detalhes do arquivo não puderam ser lidos',
  'tasks.detail.outputRefreshFailed': 'Não foi possível atualizar a saída. ',
  'tasks.detail.outputTruncated': 'Mostrando apenas o final',
  'tasks.detail.outputUnavailable': 'Saída indisponível',
  'tasks.detail.lastWrite': 'Última gravação',
  'tasks.detail.command': 'Comando',
  'tasks.detail.events': (v) => `${v?.count ?? 0} eventos`,
  'tasks.detail.exit': (v) => `sair ${v?.exitCode ?? ''}`,
  'tasks.detail.dropped': (v) => `${v?.count ?? 0} rejeitado`,
  'tasks.detail.error': 'Erro',
  'tasks.detail.stoppedBecause': 'Parou porque',
  'tasks.detail.resumeBlocked': 'Retomar bloqueado',
  'tasks.detail.progress': 'Progresso',
  'tasks.detail.prompt': 'Prompt',
  'tasks.detail.type': 'Tipo',
  'tasks.detail.runtime': 'Duração',
  'tasks.detail.eventCount': 'Contagem de eventos',
  'tasks.detail.pid': 'PID',
  'tasks.detail.lastEvent': 'Último evento',
  'tasks.detail.droppedCount': 'Derrubados',
  'tasks.detail.exitCode': 'Código de saída',
  'tasks.detail.tokenCount': 'Contagem de tokens',
  'tasks.detail.toolCallCount': 'Contagem de chamadas de ferramenta',
  'tasks.detail.tokens': (v) => `${v?.count ?? 0} tokens`,
  'tasks.detail.toolCalls': (v) => `${v?.count ?? 0} chamadas de ferramenta`,
  'tasks.detail.nesting': 'Aninhamento',
  'tasks.detail.nestingValue': (v) =>
    `Nível ${v?.level ?? '?'} · de ${v?.parent ?? '?'}`,
  'tasks.detail.nestingLevel': (v) => `Nível ${v?.level ?? '?'}`,
  'tasks.row.from': (v) => `a partir de ${v?.parent ?? '?'}`,
  'tasks.row.nested': 'aninhado',
  'tips.items':
    'Tipo / para ver todos os comandos disponíveis.|Use @ para referenciar caminhos de arquivo.|Pressione Esc para cancelar uma solicitação em andamento.|Use Shift+Enter para uma nova linha.|Pressione ↑↓ para navegar no histórico de mensagens.',
  'tools.available': 'Ferramentas disponíveis:',
  'tools.none': 'Nenhuma ferramenta disponível.',
  'tools.empty':
    'Nenhuma ferramenta integrada disponível. Abra uma sessão primeiro.',
  'tools.footer': (v) =>
    v?.name
      ? `${v?.details ? 'Enter/Espaço para detalhes · ' : ''} para alternar ${v.name} · r para atualizar · Esc para fechar`
      : 'r para atualizar · Esc para fechar',
  'tools.details.hide': 'Ocultar detalhes',
  'tools.details.show': 'Mostrar detalhes',
  'tools.description': 'Descrição',
  'tools.details': 'Detalhes da ferramenta',
  'tools.loading': 'Carregando ferramentas...',
  'tools.name': 'Nome da ferramenta',
  'tools.noDescription': 'Sem descrição',
  'tools.noMatches': 'Nenhuma ferramenta correspondente.',
  'tools.search': 'Buscar ferramentas…',
  'tools.status': 'Status',
  'tools.status.disabled': 'desativado',
  'tools.status.enabled': 'ativado',
  'tools.summary': (v) => `${v?.enabled ?? 0}/${v?.total ?? 0} ativado`,
  'tools.title': 'Ferramentas',
  'tools.update.disable': 'Desativar',
  'tools.update.enable': 'Ativar',
  'tools.updating': 'Atualizando...',
  'tool.collapse': '▼ Recolher',
  'tool.expand': 'Expandir',
  'tool.viewFile': 'Ver arquivo',
  'tool.viewImage': 'Ver imagem',
  'tool.viewCurrentFile': 'Ver o arquivo atual',
  'tool.collapseHint': 'Recolher',
  'tool.status.failed': 'Falhou',
  'toolGroup.moreKinds': (v) => ` +${v?.count ?? 0}`,
  'toolGroup.summary': actionCountPt(
    'ferramenta',
    'ferramentas',
    'Executou ',
    'ferramenta',
    'ferramentas',
  ),
  'toolGroup.summary.ranAgents': actionCountPt(
    'agente',
    'agentes',
    'Executou ',
    'agente',
    'agentes',
  ),
  'toolGroup.summary.editedFiles': actionCountPt(
    'edição de arquivo',
    'edições de arquivo',
    'Editou arquivos ',
    'vez',
    'vezes',
  ),
  'toolGroup.summary.ranCommands': actionCountPt(
    'comando',
    'comandos',
    'Executou ',
    'comando',
    'comandos',
  ),
  'toolGroup.summary.readFiles': actionCountPt(
    'arquivo lido',
    'arquivos lidos',
    'Leu arquivos ',
    'vez',
    'vezes',
  ),
  'toolGroup.summary.searched': actionCountPt(
    'busca',
    'buscas',
    'Pesquisou ',
    'vez',
    'vezes',
  ),
  'toolGroup.summary.updatedTodos': (v) =>
    `Lista de tarefas atualizada${v?.count === 1 ? '' : ` ${v?.count ?? 0} vezes`}`,
  'toolGroup.summary.provideInformation': 'Forneça informações',
  'toolGroup.summary.askedQuestions': actionCountPt(
    'pergunta',
    'perguntas',
    'Fez ',
    'pergunta',
    'perguntas',
  ),
  'toolGroup.summary.otherTools': actionCountPt(
    'outra chamada',
    'outras chamadas',
    'Chamou ',
    'outra ferramenta',
    'outras ferramentas',
  ),
  'toolGroup.running': (v) =>
    Number(v?.count ?? 0) > 1
      ? `Executando ${v?.count ?? 0} ferramentas: ${v?.name ?? 'ferramenta'}`
      : `Executando ${v?.name ?? 'ferramenta'}`,
  'toolGroup.runningPrefix': 'Executando',
  'toolSummary.explicitFailed': (v) => `${v?.action ?? 'Ação'} falhou`,
  'toolSummary.explicitCancelled': (v) => `Cancelado ${v?.action ?? 'ação'}`,
  'toolSummary.mcp.running': (v) => `Chamando ${v?.tool ?? 'ferramenta'}`,
  'toolSummary.mcp.completed': (v) => `Executado ${v?.tool ?? 'ferramenta'}`,
  'toolSummary.mcp.failed': (v) => `Falhou ${v?.tool ?? 'ferramenta'}`,
  'toolSummary.mcp.cancelled': (v) => `Cancelado ${v?.tool ?? 'ferramenta'}`,
  'toolSummary.browser.open.running': (v) =>
    v?.target ? `Abrindo ${v.target}` : 'Página inicial',
  'toolSummary.browser.open.completed': (v) =>
    v?.target ? `Abrido ${v.target}` : 'Página aberta',
  'toolSummary.browser.open.failed': (v) =>
    v?.target ? `Falha ao abrir ${v.target}` : 'Falha ao abrir a página',
  'toolSummary.browser.open.cancelled': (v) =>
    v?.target
      ? `Abertura de ${v.target} cancelada`
      : 'Abertura da página cancelada',
  'toolSummary.browser.script.running': 'Executando script da página',
  'toolSummary.browser.script.completed': 'Executou script de página',
  'toolSummary.browser.script.failed': 'Falhou ao executar script de página',
  'toolSummary.browser.script.cancelled': 'Script de página cancelado',
  'toolSummary.browser.click.running': 'Clicando em elemento da página',
  'toolSummary.browser.click.completed': 'Clicou em elemento da página',
  'toolSummary.browser.click.failed': 'Falhou ao clicar em elemento da página',
  'toolSummary.browser.click.cancelled':
    'Cancelou clique em elemento da página',
  'toolSummary.browser.fill.running': 'Preenchendo formulário',
  'toolSummary.browser.fill.completed': 'Formulário preenchido',
  'toolSummary.browser.fill.failed': 'Falha ao preencher formulário',
  'toolSummary.browser.fill.cancelled': 'Preenchimento do formulário cancelado',
  'toolSummary.browser.screenshot.running': 'Capturando captura de tela',
  'toolSummary.browser.screenshot.completed': 'Captura de tela realizada',
  'toolSummary.browser.screenshot.failed': 'Falha ao capturar tela',
  'toolSummary.browser.screenshot.cancelled': 'Captura de tela cancelada',
  'toolSummary.browser.snapshot.running': 'Capturando snapshot da página',
  'toolSummary.browser.snapshot.completed': 'Captura de página concluída',
  'toolSummary.browser.snapshot.failed': 'Falha ao capturar a página',
  'toolSummary.browser.snapshot.cancelled': 'Captura de página cancelada',
  'toolSummary.browser.wait.running': 'Aguardando página',
  'toolSummary.browser.wait.completed': 'Aguardou pela página',
  'toolSummary.browser.wait.failed': 'Falha ao aguardar pela página',
  'toolSummary.browser.wait.cancelled': 'Aguardar pela página cancelado',
  'toolSummary.browser.close.running': 'Fechando página',
  'toolSummary.browser.close.completed': 'Página fechada',
  'toolSummary.browser.close.failed': 'Falha ao fechar a página',
  'toolSummary.browser.close.cancelled': 'Fechamento da página cancelado',
  'toolSummary.browser.listPages.running': 'Listando páginas abertas',
  'toolSummary.browser.listPages.completed': 'Páginas abertas listadas',
  'toolSummary.browser.listPages.failed': 'Falha ao listar páginas abertas',
  'toolSummary.browser.listPages.cancelled': 'Listagem de páginas cancelada',
  'toolSummary.browser.selectPage.running': 'Alternando para a página',
  'toolSummary.browser.selectPage.completed': 'Página alterada',
  'toolSummary.browser.selectPage.failed': 'Falha ao alterar a página',
  'toolSummary.browser.selectPage.cancelled': 'Alteração de página cancelada',
  'thinking.expand': 'Expandir pensamento',
  'thinking.collapse': 'Colapsar pensamento',
  'thinking.running': (v) => `Pensamento${v?.duration ? ` ${v.duration}` : ''}`,
  'thinking.doneBriefly': 'Pensei por um instante',
  'thinking.done': (v) =>
    v?.duration ? `Pensei por ${v.duration} segundos` : 'Pensei terminado',
  'thinking.translate': 'Traduzir',
  'thinking.translation': 'Pensamento traduzido',
  'thinking.translating': 'Traduzindo...',
  'thinking.translationThinking': 'Pensando...',
  'thinking.translationFailed': 'Falha na tradução',
  'thinking.retranslate': 'Traduzir novamente',
  'thinking.cancelTranslation': 'Cancelar',
  'thinking.closeTranslation': 'Fechar',
  'thinking.inputTokens': (v) => `Tokens de entrada: ${v?.count ?? '--'}`,
  'thinking.outputTokens': (v) => `Tokens de saída: ${v?.count ?? '--'}`,
  'sessionsOverview.current': 'Atual',
  'sessionsOverview.empty':
    'Envie uma mensagem para iniciar uma sessão e acompanhar seu status aqui.',
  'changeOverview.emptyUncommitted':
    'Após editar um arquivo no espaço de trabalho, atualize para ver as alterações não salvas.',
  'changes.scopeTurn': 'Vez',
  'changes.unifiedDescription':
    'Visualize as diferenças de vez, alterações ainda não incluídas em um commit e PRs.',
  'sessionsOverview.loadFailed': 'Falha ao carregar as sessões',
  'sessionsOverview.loading': 'Carregando sessões…',
  'sessionsOverview.noData': 'Nenhuma sessão correspondente',
  'sessionsOverview.openInSplit': 'Abrir dividido',
  'sessionsOverview.openInSplitHint':
    'Visualize as sessões selecionadas lado a lado nesta janela',
  'sessionsOverview.splitLimit': (v) =>
    `Selecione no máximo ${v?.max ?? 6} sessões para abri-las juntas`,
  'sessionsOverview.openInTab': 'Abrir em nova aba',
  'sessionsOverview.openInTabHint':
    'Abrir as sessões selecionadas em uma visualização dividida em uma nova aba do navegador',
  'sessionsOverview.popupBlocked':
    'Bloqueado. Permita pop-ups para este site para abrir sessões em novas abas.',
  'sessionsOverview.refresh': 'Atualizar',
  'sessionsOverview.restoreWorktree': 'Restaurar snapshot',
  'sessionsOverview.restoreWorktreeUnavailable':
    'O snapshot não está disponível para este espaço de trabalho',
  'sessionsOverview.restoringWorktree': 'Restaurando…',
  'sessionsOverview.restoreWorktreeFailed': 'Falha ao restaurar snapshot',
  'sessionsOverview.selectAll': 'Selecionar todos',
  'sessionsOverview.titleColumn': 'Título',
  'sessionsOverview.actions': 'Ações',
  'sessionsOverview.time': 'Horário',
  'sessionsOverview.selectedRows': (v) =>
    `${v?.count ?? 0} de ${v?.total ?? 0} linha(s) selecionada(s).`,
  'sessionsOverview.previousPage': 'Anterior',
  'sessionsOverview.nextPage': 'Próximo',
  'sessionsOverview.pageInfo': (v) =>
    `Página ${v?.page ?? 0} de ${v?.total ?? 0}`,
  'sessionsOverview.rowsPerPage': 'Linhas por página',
  'sessionsOverview.workspaceFilter': 'Filtrar por espaço de trabalho',
  'sessionsOverview.allWorkspaces': 'Todos',
  'sessionsOverview.searchPlaceholder': 'Busque título, branch, PR ou ID…',
  'sessionsOverview.workspaceAll': 'Todos os espaços de trabalho',
  'sessionsOverview.workspacesSelected': (v) =>
    `${v?.count ?? 0}/${v?.total ?? 0} espaços de trabalho`,
  'sessionsOverview.statusColumn': 'Status',
  'sessionsOverview.statusFilter': 'Filtrar pelo status da sessão',
  'sessionsOverview.filter.all': 'Todos',
  'sessionsOverview.filter.attention': 'Precisa de atenção',
  'sessionsOverview.filter.running': 'Em execução',
  'sessionsOverview.filter.idle': 'Inativo',
  'sessionsOverview.status.idle': 'Inativo',
  'sessionsOverview.details': (v) => `Detalhes de ${v?.['name'] ?? ''}`,
  'sessionsOverview.sessionCount': (v) => `${v?.total ?? 0} sessão(s)`,
  'sessionsOverview.confirmArchiveTitle': 'Arquivar sessão?',
  'sessionsOverview.confirmArchive': (v) =>
    `"${v?.['name'] ?? ''}" será movido para as sessões arquivadas.`,
  'sessionsOverview.confirmArchiveBulkTitle': (v) =>
    `Arquivar ${v?.count ?? 0} sessões?`,
  'sessionsOverview.confirmArchiveBulk': (v) =>
    `As ${v?.count ?? 0} sessões selecionadas serão movidas para as sessões arquivadas.`,
  'sessionsOverview.confirmDeleteTitle': 'Excluir sessão?',
  'sessionsOverview.confirmDelete': (v) =>
    `"${v?.['name'] ?? ''}" e seu histórico de conversa serão excluídos permanentemente. Isso não pode ser desfeito.`,
  'sessionsOverview.deleteFailed': 'Falha ao excluir sessão',
  'sessionsOverview.archiveFailed': 'Falha ao arquivar sessão',
  'sessionsOverview.actionUnavailable':
    'Esta ação não está disponível para a sessão ou espaço de trabalho selecionado',
  'sessionsOverview.bulkArchive': 'Arquivar',
  'sessionsOverview.bulkArchiveHint': (v) =>
    `Arquivar ${v?.count ?? 0} sessões selecionadas`,
  'sessionsOverview.bulkDelete': 'Excluir',
  'sessionsOverview.bulkDeleteHint': (v) =>
    `Excluir ${v?.count ?? 0} sessões selecionadas`,
  'sessionsOverview.confirmDeleteBulkTitle': (v) =>
    `Excluir ${v?.count ?? 0} sessões?`,
  'sessionsOverview.confirmDeleteBulk': (v) =>
    `${v?.count ?? 0} sessões selecionadas e seu histórico de conversa serão permanentemente excluídos. Isso não pode ser desfeito.`,
  'sessionsOverview.selectSession': (v) => `Selecionar ${v?.['name'] ?? ''}`,
  'sessionsOverview.status.askUserQuestion': 'Entrada do usuário necessária',
  'sessionsOverview.status.needsApproval': 'Precisa de aprovação',
  'sessionsOverview.status.running': 'Em execução',
  'sessionsOverview.title': 'Visão geral de sessões',
  'workspacesOverview.title': 'Espaços de trabalho',
  'workspacesOverview.count': (v) => `${v?.count ?? 0} espaços de trabalho`,
  'workspacesOverview.column.name': 'Nome',
  'workspacesOverview.column.path': 'Caminho',
  'workspacesOverview.column.sessions': 'Sessões',
  'workspacesOverview.column.mcp': 'MCP',
  'workspacesOverview.column.git': 'Ramo',
  'workspacesOverview.column.lastActivity': 'Última atividade',
  'workspacesOverview.column.actions': 'Ações',
  'workspacesOverview.primaryBadge': 'principal',
  'workspacesOverview.running': (v) => `${v?.count ?? 0} em execução`,
  'workspacesOverview.attention': (v) => `${v?.count ?? 0} precisa de atenção`,
  'workspacesOverview.truncated':
    'Mais sessões do que uma página; as contagens são um limite inferior.',
  'workspacesOverview.dirty': (v) => `${v?.count ?? 0} alterados`,
  'workspacesOverview.mcpFailed': (v) => `${v?.count ?? 0} falharam`,
  'workspacesOverview.newTask': 'Nova sessão',
  'workspacesOverview.trust': 'Confiar',
  'workspacesOverview.trusting': 'Confiando…',
  'workspacesOverview.trustFailed':
    'Não foi possível confiar no espaço de trabalho',
  'workspacesOverview.remove': 'Remover espaço de trabalho',
  'workspacesOverview.back': 'Voltar',
  'splitView.title': 'Dividir tela',
  'splitView.count': (v) => `${v?.count ?? 0} painéis`,
  'splitView.addPane': 'Adicionar sessão',
  'splitView.closePane': 'Fechar painel',
  'splitView.maximizePane': 'Maximizar painel',
  'splitView.restorePane': 'Restaurar painel',
  'splitView.morePaneActions': 'Mais ações do painel',
  'splitView.defaultActionLabel': 'Ação',
  'splitView.paneError': 'Esta aba de sessão encontrou um erro',
  'splitView.paneConnectionError': 'Conexão perdida',
  'splitView.outerApprovalPending':
    'Sua sessão principal está aguardando aprovação.',
  'splitView.goToApproval': 'Ir até lá',
  'splitView.pendingCount': (v) => `${v?.count ?? 0} aguardando entrada`,
  'splitView.nextPending': 'Ir para a próxima sessão que aguarda entrada',
  'splitView.noOtherSessions': 'Nenhuma outra sessão',
  'splitView.empty':
    'Nenhuma sessão no espaço de trabalho. Adicione uma para começar.',
  'splitView.composerPlaceholder': 'Mande esta sessão…',
  'splitView.openInChat': 'Abrir no chat',
  'splitView.paneReconnect': 'Reconectar',
  'splitView.paneReconnecting': 'Reconectando…',
  'splitView.paneStatusRunning': 'Em execução',
  'splitView.paneStatusApproval': 'Aguardando entrada',
  'splitView.paneStatusError': 'Erro de conexão',
  'splitView.paneTabs': 'Painéis da visão dividida',
  'splitView.pickerSearchPlaceholder': 'Buscar sessões…',
  'splitView.pickerSearchLabel': 'Filtrar sessões para adicionar',
  'splitView.pickerNoMatches': 'Nenhuma sessão correspondente',
  'channels.title': 'Canais',
  'channels.description':
    'Conecte o Qwen Code aos lugares onde sua equipe já trabalha.',
  'channels.summary': (v) =>
    `${v?.workspace ?? ''} · ${v?.count ?? 0} configurado`,
  'channels.workspace.current': 'Espaço de trabalho atual',
  'channels.workspace.label': 'Espaço de trabalho',
  'channels.workspace.primary': 'Primário',
  'channels.loading': 'Carregando canais',
  'channels.configuredCount': (v) =>
    pluralPt(v?.count, 'canal configurado', 'canais configurados'),
  'channels.configured': 'Canais configurados',
  'channels.configured.description':
    'Gerencie os bots que recebem e entregam mensagens para este espaço de trabalho.',
  'channels.availablePlatforms': 'Plataformas disponíveis',
  'channels.availablePlatforms.description':
    'Escolha uma plataforma para adicionar outra conexão a este espaço de trabalho.',
  'channels.platform.available': 'Disponível',
  'channels.platform.configure': 'Configurar',
  'channels.platform.add': 'Adicionar conexão',
  'channels.platform.name.dingtalk': 'DingTalk',
  'channels.platform.name.feishu': 'Feishu',
  'channels.platform.name.wecom': 'WeCom',
  'channels.platform.name.generic-webhook': 'Webhook genérico',
  'channels.method.title': (v) =>
    `Escolha uma conexão ${v?.platform ?? 'Canal'}`,
  'channels.method.description': (v) =>
    `Escolha como este Canal se conecta ao ${v?.platform ?? 'a plataforma'}.`,
  'channels.method.applicationBot': 'Bot de aplicação',
  'channels.method.applicationBot.description':
    'Receba mensagens e responda usando um bot de aplicação.',
  'channels.method.intelligentBot': 'Bot inteligente',
  'channels.method.intelligentBot.description':
    'Receba mensagens e responda usando um bot inteligente.',
  'channels.method.webhook': 'Webhook (somente envio)',
  'channels.method.webhook.description':
    'Enviar notificações para o grupo configurado por um webhook personalizado.',
  'channels.status.readyToSend': 'Pronto para enviar',
  'channels.statusDescription.readyToSend':
    'Pronto localmente. As credenciais remotas são verificadas no envio.',
  'channels.statusDescription.notReadyToSend':
    'Não está pronto para enviar notificações.',
  'channels.statusDescription.outbound':
    'Envia notificações para o destino configurado.',
  'channels.platform.configureNamed': (v) =>
    `Configurar ${v?.platform ?? 'Canal'}`,
  'channels.status.stopped': 'Parado',
  'channels.status.starting': 'Iniciando',
  'channels.health.all': 'Todos',
  'channels.health.filter': 'Filtre pelo status de execução',
  'channels.health.inbound': 'Último recebido',
  'channels.health.outbound': 'Enviado por último',
  'channels.health.poll': 'Puxado por último',
  'channels.health.none':
    'Nenhum registro de envio/recebimento ou polling correspondente',
  'channels.health.noneTruncated':
    'Nenhum registro de envio/recebimento ou polling correspondente na janela recente de logs',
  'channels.status.connected': 'Conectado',
  'channels.status.partial': 'Parcialmente conectado',
  'channels.status.error': 'Erro',
  'channels.statusDescription.stopped': 'Offline e não recebendo mensagens.',
  'channels.statusDescription.starting': 'Conectando-se à plataforma agora.',
  'channels.statusDescription.connected':
    'Online e pronto para receber mensagens.',
  'channels.statusDescription.partial':
    'Conectado, mas algumas funcionalidades estão indisponíveis.',
  'channels.statusDescription.error':
    'Precisa de atenção antes de conseguir se conectar.',
  'channels.startsWithServe': 'Conectar quando o Qwen Code iniciar',
  'channels.startsWithServe.description':
    'Torne este canal online automaticamente após o Qwen Code iniciar.',
  'channels.unsupported.title': 'A gestão de canais não é suportada',
  'channels.unsupported.description':
    'Atualize o Qwen Code para uma versão que suporte a gestão de canais.',
  'channels.readOnly.title': 'A gestão de canais é somente leitura',
  'channels.readOnly.description':
    'Reinicie o Qwen Code com um token de bearer para controlar os canais.',
  'channels.loadError.title': 'Não foi possível carregar os canais',
  'channels.empty.title': 'Nenhum canal suportado configurado',
  'channels.empty.description':
    'Configure WeChat, DingTalk, WeCom, Feishu, GitHub, GitLab ou E-mail para receber mensagens neste espaço de trabalho.',
  'channels.runtimeError': 'Erro de execução do canal',
  'channels.action.back': 'Voltar',
  'channels.action.refresh': 'Atualizar',
  'channels.action.start': 'Iniciar',
  'channels.action.stop': 'Parar',
  'channels.action.restart': 'Reiniciar',
  'channels.action.restartNamed': (v) => `Reiniciar ${v?.name ?? 'Canal'}`,
  'channels.action.startWithServeNamed': (v) =>
    `Conectar quando o Qwen Code iniciar: ${v?.name ?? 'Canal'}`,
  'channels.action.retry': 'Reenviar',
  'channels.action.edit': 'Editar',
  'channels.action.editNamed': (v) => `Editar ${v?.name ?? 'Canal'}`,
  'channels.action.moreNamed': (v) => `Mais ações para ${v?.name ?? 'Canal'}`,
  'channels.action.delete': 'Excluir',
  'channels.action.deleteNamed': (v) => `Excluir ${v?.name ?? 'Canal'}`,
  'channels.delete.title': (v) => `Excluir ${v?.name ?? 'Canal'}?`,
  'channels.delete.description':
    'O canal será parado e removido deste espaço de trabalho. Esta ação não pode ser desfeita.',
  'channels.delete.error': 'O Canal não foi excluído',
  'channels.editor.addTitle': (v) => `Configurar ${v?.platform ?? 'Canal'}`,
  'channels.editor.editTitle': (v) => `Editar ${v?.platform ?? 'Canal'}`,
  'channels.editor.addDescription':
    'Conecte um espaço de trabalho registrado a um aplicativo existente na plataforma.',
  'channels.editor.editDescription':
    'Atualize as configurações públicas ou altere explicitamente as credenciais armazenadas.',
  'channels.editor.section.identity': 'Identidade',
  'channels.editor.section.credentials': 'Credenciais',
  'channels.editor.section.connection': 'Conexão',
  'channels.editor.section.routing': 'Notificações e roteamento',
  'channels.editor.section.boundSessions': 'Sessões vinculadas ao PR',
  'channels.editor.section.boundSessions.description':
    'Os eventos monitorados se aplicam a PRs vinculados a uma sessão ao vivo. Ative a entrega primeiro, depois escolha as transições a monitorar.',
  'channels.editor.section.session': 'Gerenciamento de conversas',
  'channels.editor.section.access': 'Controle de acesso',
  'channels.editor.section.access.description':
    'Configure o acesso a mensagens diretas e em grupos separadamente.',
  'channels.editor.draftPreview': 'Prévia do rascunho',
  'channels.editor.draftPreview.incompatibleWithNamedTasks':
    'conflita com tarefas nomeadas',
  'channels.editor.section.advanced': 'Configurações avançadas',
  'channels.editor.section.advanced.description':
    'Ajustes raramente alterados de sintonia para conexão, roteamento e comportamento de sessão.',
  'channels.editor.section.advanced.configuredCount': (v) =>
    `${v?.count ?? 0} configuradas`,
  'channels.editor.session.isolation': 'Isolamento de conversa',
  'channels.editor.instanceName': 'Nome da instância',
  'channels.editor.instanceNamePlaceholder': 'por exemplo, release-bot',
  'channels.editor.workspace': 'Espaço de trabalho',
  'channels.editor.workspace.description':
    'Mensagens, sessões e configurações do Canal pertencem a este espaço de trabalho. O espaço de trabalho principal é selecionado por padrão.',
  'channels.editor.workspace.lockedDescription':
    'Um Canal configurado permanece vinculado ao seu espaço de trabalho. Crie outra instância para usar um espaço de trabalho diferente.',
  'channels.editor.environmentReference': 'Suportado por $ENV_VAR',
  'channels.editor.field.sessionScope': 'Escopo da sessão',
  'channels.editor.field.sessionScope.description':
    'Controla quais conversas de entrada compartilham uma sessão de agente.',
  'channels.editor.field.sessionScope.option.user': 'Por usuário e chat',
  'channels.editor.field.sessionScope.option.thread': 'Por thread',
  'channels.editor.field.sessionScope.option.chat_thread': 'Por chat e thread',
  'channels.editor.field.sessionScope.option.single':
    'Uma sessão compartilhada',
  'channels.qrLogin.title': 'Vincular por QR code',
  'channels.qrLogin.description':
    'Escaneie com o app móvel QQ para vincular um bot. O segredo permanece nesta máquina.',
  'channels.qrLogin.start': 'Escaneie para vincular',
  'channels.qrLogin.refresh': 'Novo código',
  'channels.qrLogin.waiting': 'Preparando o código QR…',
  'channels.qrLogin.scanHint':
    'Abra o QQ no seu celular e escaneie este código.',
  'channels.qrLogin.imageAlt': 'Código QR para vincular o bot do QQ',
  'channels.qrLogin.bound':
    'Vinculado. O canal agora usa as novas credenciais.',
  'channels.qrLogin.failed': 'Falha ao vincular',
  'channels.qrLogin.expired': 'O código expirou. Solicite um novo.',
  'channels.qrLogin.cancelled': 'Vinculação cancelada.',
  'channels.qrLogin.error': 'Não foi possível concluir a vinculação do QR.',
  'channels.editor.field.dingtalk.clientId': 'ID do Cliente (AppKey)',
  'channels.editor.field.dingtalk.clientSecret':
    'Segredo do Cliente (AppSecret)',
  'channels.editor.field.webhook.webhookUrl': 'URL do Webhook',
  'channels.editor.field.webhook.webhookUrl.description':
    'Endereço secreto do webhook do seu bot personalizado.',
  'channels.editor.field.webhook.signingSecret': 'Segredo de assinatura',
  'channels.editor.field.webhook.signingSecret.description':
    'Obrigatório se a verificação de assinatura estiver habilitada para o bot personalizado.',
  'channels.editor.field.genericWebhook.webhookUrl': 'URL do Webhook',
  'channels.editor.field.genericWebhook.webhookUrl.description':
    'Seu endpoint HTTPS do receptor. Endpoints locais ou privados exigem a configuração avançada abaixo.',
  'channels.editor.field.genericWebhook.bearerToken': 'Token de bearer',
  'channels.editor.field.genericWebhook.bearerToken.description':
    'Token opcional enviado no cabeçalho Authorization. Deixe vazio se seu receptor não exigir.',
  'channels.editor.field.genericWebhook.allowPrivateNetwork':
    'Permitir endpoints locais e privados',
  'channels.editor.field.genericWebhook.networkDescription':
    'Acesso à rede para este endpoint.',
  'channels.editor.field.genericWebhook.allowPrivateNetwork.description':
    'Permitir que este endpoint use endereços locais ou privados, incluindo HTTP. Localhost se refere ao host ou contêiner do daemon Qwen Code. Endpoints públicos ainda exigem HTTPS.',
  'channels.editor.field.weixin.groupPolicy': 'Política de grupo',
  'channels.editor.field.weixin.groupPolicy.description':
    'O bot WeChat iLink só suporta mensagens diretas, então grupos permanecem desativados.',
  'channels.editor.field.weixin.groupPolicy.option.disabled': 'Desativado',
  'channels.editor.field.weixin.allowedUsers':
    'Usuários pré-aprovados (opcional)',
  'channels.editor.field.weixin.allowedUsers.description':
    'Deixe em branco e aprove as pessoas em "Solicitações pendentes" abaixo — uma aprovação é lembrada. Preencha este campo apenas para pré-aprovar alguém cujo ID de usuário na plataforma você já tem (parece com oAbCd…@im.wechat). Um nome ou apelido do WeChat não corresponde aqui e é ignorado silenciosamente.',
  'channels.weixin.title': 'Conta do WeChat',
  'channels.weixin.description':
    'Faça login escaneando um QR code com o WeChat. Esta conta é compartilhada por todos os canais WeChat neste daemon.',
  'channels.weixin.loggedIn': 'Conectado',
  'channels.weixin.loggedOut': 'Não conectado',
  'channels.weixin.login': 'Fazer login com QR code',
  'channels.weixin.relogin': 'Entrar novamente',
  'channels.weixin.logout': 'Sair',
  'channels.weixin.refresh': 'Atualizar o código QR',
  'channels.weixin.waiting': 'Escaneie o código QR com o WeChat.',
  'channels.weixin.preparing': 'Preparando um novo código QR…',
  'channels.weixin.scanned': 'Escaneado. Confirme no seu telefone.',
  'channels.weixin.ready': 'WeChat conectado.',
  'channels.weixin.expired':
    'Código QR expirado. Atualize para tentar novamente.',
  'channels.weixin.error': 'Falha ao fazer login no WeChat. Tente novamente.',
  'channels.weixin.credentialsError':
    'WeChat conectado, mas o daemon não conseguiu salvar as credenciais. Verifique se o diretório de home dele é gravável e tente novamente.',
  'channels.weixin.unsupported':
    'Este daemon não suporta login no WeChat. Atualize o daemon ou execute "qwen channel configure-weixin" no host.',
  'channels.weixin.restartHint':
    'Os canais que já estão em execução mantêm a conta anterior até serem reiniciados.',
  'channels.weixin.userId': (v) => `ID do usuário: ${v?.id ?? ''}`,
  'channels.weixin.savedAt': (v) => `Entrou em sessão em ${v?.time ?? ''}`,
  'channels.weixin.qrAlt': 'Código QR de login do WeChat',
  'channels.weixin.openUrl': 'Abra a URL de login',
  'channels.editor.field.wecom.botId': 'ID do Bot',
  'channels.editor.field.wecom.secret': 'Segredo do Bot',
  'channels.editor.field.wecom.wsUrl': 'URL do WebSocket',
  'channels.editor.field.feishu.clientId': 'ID do App',
  'channels.editor.field.feishu.clientSecret': 'Segredo do App',
  'channels.editor.field.github.token': 'Token de Acesso Pessoal',
  'channels.editor.field.github.token.description':
    'Token clássico opcional com escopo "notificações". Substitui a autenticação local do gh.',
  'channels.editor.field.github.token.localGhHint':
    'A autenticação local do gh foi selecionada. O token não pode ser editado aqui e qualquer token armazenado é removido ao salvar.',
  'channels.editor.field.github.allowedRepos': 'Repositórios permitidos',
  'channels.editor.field.github.allowedRepos.description':
    'Nomes completos de repositórios separados por vírgula, por exemplo owner/repo.',
  'channels.editor.field.github.allowedRepos.placeholder': 'owner/repo',
  'channels.editor.field.gitlab.allowedRepos': 'Projetos permitidos',
  'channels.editor.field.gitlab.allowedRepos.description':
    'Caminhos de projeto separados por vírgula, por exemplo grupo/subgrupo/projeto.',
  'channels.editor.field.gitlab.allowedRepos.placeholder': 'grupo/projeto',
  'channels.editor.field.github.useLocalGh':
    'Use autenticação local do GitHub CLI',
  'channels.editor.field.github.useLocalGh.description':
    'Reutilize explicitamente a conta do host do daemon com login do gh em nível global quando nenhum token estiver configurado',
  'channels.editor.field.github.baseUrl': 'URL da API Base',
  'channels.editor.field.github.baseUrl.description':
    'Raiz da API do GitHub Enterprise (ex.: https://ghe.example.com/api/v3). Deixe vazio para github.com',
  'channels.editor.field.github.pollInterval': 'Intervalo de verificação (ms)',
  'channels.editor.field.github.pollInterval.description':
    'Com que frequência verificar o GitHub em busca de novas notificações. Deixe vazio para 60000 (um minuto). A verificação em estado estacionário é aumentada para o X-Poll-Interval do endpoint quando este é maior, o que também controla o ritmo da observação de PRs; assim, um valor menor não torna a detecção mais rápida; no padrão, o cabeçalho também é de 60s.',
  'channels.editor.field.github.repositorySettings':
    'Configurações por repositório',
  'channels.editor.field.github.repositorySettings.description':
    'Cada repositório autorizado herda as configurações do espaço de trabalho abaixo até que você as sobrescreva aqui.',
  'channels.editor.field.github.requireMention': 'Exigir menção',
  'channels.editor.field.github.requireMention.inheritOn':
    'Herdar (exigir menção)',
  'channels.editor.field.github.requireMention.inheritOff':
    'Herdar (responder sem menção)',
  'channels.editor.field.github.requireMention.on': 'Exigir menção',
  'channels.editor.field.github.requireMention.off': 'Responder sem menção',
  'channels.editor.field.github.repositorySenders': 'Quem pode falar',
  'channels.editor.field.github.repositorySenders.inheritOpen':
    'Herdar (qualquer pessoa)',
  'channels.editor.field.github.repositorySenders.inheritAllowlist':
    'Herdar (somente lista de permissões)',
  'channels.editor.field.github.repositorySenders.open': 'Qualquer pessoa',
  'channels.editor.field.github.repositorySenders.allowlist':
    'Somente lista de permissões',
  'channels.editor.field.github.repositorySpeakers': 'Falantes permitidos',
  'channels.editor.field.github.repositorySpeakers.placeholder': 'alice, bob',
  'channels.editor.field.github.repositorySpeakers.description':
    'Login do GitHub permitido para iniciar tarefas neste repositório. Vazio significa ninguém.',
  'channels.editor.field.github.repositorySpeakers.inherited':
    'Login do GitHub permitido neste repositório. Deixe vazio para usar a lista do canal.',
  'channels.editor.field.gitlab.repositorySpeakers.description':
    'Usuários do GitLab permitidos para iniciar tarefas neste projeto. Vazio significa ninguém.',
  'channels.editor.field.gitlab.repositorySpeakers.inherited':
    'Usuários do GitLab permitidos neste projeto. Deixe vazio para usar a lista do canal.',
  'channels.editor.field.github.retainedRepositorySettings.title':
    'Configurações do repositório ainda se aplicam',
  'channels.editor.field.github.retainedRepositorySettings.description': (v) =>
    `Estes repositórios mantêm suas próprias configurações de falantes e menções, mesmo que a política do grupo não use mais uma lista de permissões: ${v?.repositories ?? ''}. Altere a política do grupo de volta para Lista de permissões para editá-los.`,
  'channels.editor.field.github.retainedRepositorySettings.disabled.title':
    'As configurações do repositório são mantidas, mas não aplicadas',
  'channels.editor.field.github.retainedRepositorySettings.disabled.description':
    (v) =>
      `A política de grupo está Desativada, portanto nenhum tráfego de repositório é processado. Esses repositórios mantêm suas próprias configurações de speaker e de menções, e as aplicam novamente assim que a política admite tráfego de grupo: ${v?.repositories ?? ''}. Altere a política de grupo para Permitida novamente para editá-las.`,
  'channels.editor.field.github.groupPolicy': 'Política de Grupo',
  'channels.editor.field.github.groupPolicy.description':
    'Deve ser "Permitido", "Permitida" ou "Emparelhamento" para que as notificações sejam enviadas',
  'channels.editor.field.github.reasonFilter': 'Filtro de Motivo',
  'channels.editor.field.github.reasonFilter.description':
    'Opcional. Apenas notificações com um motivo marcado são processadas. Desmarque todos os motivos para processar todos.',
  'channels.editor.field.github.reasonFilter.option.mention':
    'menção — o bot foi @mencionado',
  'channels.editor.field.github.reasonFilter.option.review_requested':
    'revisão solicitada — o bot, ou uma equipe a que ele pertence, foi solicitado a revisar uma solicitação de pull request',
  'channels.editor.field.github.reasonFilter.option.assign':
    'atribuído — o bot foi atribuído à issue',
  'channels.editor.field.github.reasonFilter.option.author':
    'autor — o bot criou o tópico',
  'channels.editor.field.github.reasonFilter.option.comment':
    'comentário — o bot comentou no tópico',
  'channels.editor.field.github.reasonFilter.option.ci_activity':
    'atividade_ci — uma execução de workflow que o bot ativou foi concluída',
  'channels.editor.field.github.reasonFilter.option.manual':
    'manual — o bot se inscreveu no tópico a partir de uma issue ou pull request',
  'channels.editor.field.github.reasonFilter.option.state_change':
    'alteração_de_estado — o bot alterou o estado do tópico, como fechar uma issue',
  'channels.editor.field.github.reasonFilter.option.subscribed':
    'inscrito — o bot está acompanhando o repositório',
  'channels.editor.field.github.reasonFilter.option.team_mention':
    'menção_de_equipe — uma equipe à qual o pertence está @mencionada',
  'channels.editor.field.github.reasonFilter.option.security_alert':
    'alerta de segurança — o GitHub encontrou uma vulnerabilidade de segurança no repositório',
  'channels.editor.field.github.reasonFilter.option.approval_requested':
    'aprovação solicitada — o bot foi solicitado a revisar e aprovar uma implantação',
  'channels.editor.field.github.reasonFilter.option.invitation':
    'convite — o bot aceitou um convite para contribuir com o repositório',
  'channels.editor.field.github.reasonFilter.option.member_feature_requested':
    'requisição de recurso de membro — membros da organização pediram para habilitar um recurso, como o Copilot',
  'channels.editor.field.github.reasonFilter.option.security_advisory_credit':
    'crédito de aviso de segurança — o bot foi creditado por contribuir com um aviso de segurança',
  'channels.editor.field.github.repoFilterMode': 'Filtro de Repositório',
  'channels.editor.field.github.repoFilterMode.description':
    'Filtre notificações entrantes por repositório. Notificações sobre PRs vinculados a uma sessão também são filtradas; apenas os eventos de acompanhamento do estado do PR deles contornam o filtro.',
  'channels.editor.field.github.repoFilterMode.option.off':
    'Desativado — todos os repositórios',
  'channels.editor.field.github.repoFilterMode.option.allowlist':
    'Lista permitida — apenas repositórios listados',
  'channels.editor.field.github.repoFilterMode.option.blocklist':
    'Lista bloqueada — todos, exceto os repositórios listados',
  'channels.editor.field.github.repoFilter': 'Repositórios filtrados',
  'channels.editor.field.github.repoFilter.description':
    'Nomes de proprietário/repositório separados por vírgula. Você pode colar URLs de repositório ou PR; elas são reduzidas para proprietário/repositório no salvamento.',
  'channels.editor.field.github.deliverToBoundSessions':
    'Entregar para Sessões Vinculadas a PR',
  'channels.editor.field.github.deliverToBoundSessions.description':
    'Entregar eventos para PRs vinculados a uma sessão ativa como prompt naquela sessão, em vez de uma sessão de propriedade de canal. Exige um canal gerenciado por daemon.',
  'channels.editor.field.github.requireBoundWatch':
    'Exigir Watch Ativo para Sessões de Revisão/Verificação',
  'channels.editor.field.github.requireBoundWatch.description':
    'Entregue apenas eventos para sessões vinculadas a PR que mantenham um watch ativo naquele PR (um /autofix-pr watch ou /verify-pr --watch). As sessões de disparo único /review e /verify-pr permanecem vinculadas, mas não recebem nada; eventos sem sessão elegível são encerrados em particular, em vez de uma resposta pública. Exige Entregar para Sessões Vinculadas a PR. Estado de watch desconhecido (falha de detecção) mantém as entregas.',
  'channels.editor.field.github.requireBoundWatch.disabledHint':
    'Ative "Entregar para Sessões Vinculadas ao PR" acima para exigir uma observação ativa.',
  'channels.editor.field.github.prCommentWatch':
    'Observação de Comentário de PR',
  'channels.editor.field.github.prCommentWatch.description':
    'Observe conversas da mesma conta e comentários de revisão inline em PRs vinculados e entregue cada novo para todas as sessões vinculadas que não o publicaram. Ativado por padrão; desative para desativar. Exige Entregar para Sessões Vinculadas ao PR.',
  'channels.editor.field.github.trustedCiBotLogin':
    'Entrada de Bot de CI Confiável',
  'channels.editor.field.github.trustedCiBotLogin.description':
    'Login opcional do bot de patrulha de falhas de CI confiável. Quando configurado junto com Entregar para Sessões Vinculadas ao PR, avisos verificados de falha de CI compartilham o comprovante privado de deduplicação com as observações de observação de PR do daemon.',
  'channels.editor.field.github.prWatchEvents': 'Eventos de Observação de PR',
  'channels.editor.field.github.prWatchEvents.description':
    'Descontinuado. O daemon agora detecta transições de estado de PR: configure serve.sessionPrWatch nas configurações do daemon. Por uma única versão menor, a chave é aceita e lida como um alias por host para PRs no host web deste canal enquanto essa configuração não estiver definida e Entregar para Sessões Vinculadas ao PR estiver ativada.',
  'channels.editor.field.github.prWatchEvents.disabledHint':
    'Ative "Entregar para Sessões Vinculadas ao PR" acima para selecionar eventos de observação.',
  'channels.editor.field.github.prWatchEvents.option.ci_failure':
    'falha no CI — verificações do CI ficam vermelhas em um commit raiz',
  'channels.editor.field.github.prWatchEvents.option.merge_conflict':
    'conflito de merge — o PR apresenta um conflito de merge',
  'channels.editor.field.github.prWatchEvents.option.head_change':
    'alteração no commit raiz — o commit raiz do PR muda',
  'channels.editor.field.github.prWatchEvents.option.state_change':
    'alteração de estado — o PR é fundido ou fechado',
  'channels.editor.field.github.boundSessionActions':
    'Ações Vinculadas de Sessão',
  'channels.editor.field.github.boundSessionActions.description':
    'Opcional. Modelos de instrução enviados para sessões vinculadas ao PR. Escolha uma chave de evento abaixo; um prefixo de papel (review:, verify:, fix:) direciona apenas para esse papel vinculado. Exige Entregar para Sessões Vinculadas. Cada papel com uma chave correspondente recebe sua própria entrega; papéis sem uma pulam o evento. Variáveis: %repo%, %pr%, %url%, %title%, %event%, %sender%, %role%; %% para um % literal. Deixe vazio para o prompt genérico padrão.',
  'channels.editor.field.github.boundSessionActions.disabledHint':
    'Ative "Entregar para Sessões Vinculadas a PRs" acima para adicionar modelos.',
  'channels.editor.field.github.boundSessionActions.group.any':
    'Qualquer papel',
  'channels.editor.field.github.boundSessionActions.group.review':
    'revisão — sessões de revisão de código',
  'channels.editor.field.github.boundSessionActions.group.verify':
    'verificação — sessões de verificação',
  'channels.editor.field.github.boundSessionActions.group.fix':
    'correção — sessões de correção',
  'channels.editor.field.github.boundSessionActions.empty':
    'Nenhum modelo configurado ainda.',
  'channels.editor.field.github.boundSessionActions.addPlaceholder':
    'Adicionar modelo…',
  'channels.editor.field.gitlab.action_prompt_template.empty':
    'Nenhum modelo configurado ainda.',
  'channels.editor.field.gitlab.action_prompt_template.addPlaceholder':
    'Adicionar modelo…',
  'channels.editor.record.addPlaceholder': 'Adicionar entrada…',
  'channels.editor.record.empty': 'Nenhuma entrada configurada ainda.',
  'channels.editor.record.remove': (v) => `Remover ${v?.key ?? ''}`,
  'channels.editor.field.gitlab.token': 'Token de Acesso Pessoal',
  'channels.editor.field.gitlab.token.description':
    'PAT com escopos "read_api" + "api"',
  'channels.editor.field.gitlab.baseUrl': 'URL da instância',
  'channels.editor.field.gitlab.baseUrl.description':
    'URL da instância autohospedada (ex.: https://gitlab.example.com). Deixe vazio para o gitlab.com',
  'channels.editor.field.gitlab.groupPolicy': 'Política de Grupo',
  'channels.editor.field.gitlab.groupPolicy.description':
    'Deve ser "Aberto", "Lista de Permissões" ou "Emparelhamento" para que todas as tarefas sejam processadas',
  'channels.editor.field.gitlab.action_prompt_template': 'Modelos de Ação',
  'channels.editor.field.gitlab.action_prompt_template.description':
    'Somente ações com um modelo são processadas; as demais são puladas. Variáveis do modelo: %project%, %project_url%, %author%, %target_type%, %iid%, %title%, %description%, %todo_id%. Use %% para um % literal. Exemplo para "mencionado": Projeto: %project% | Autor: %author% | Título: %title%',
  'channels.editor.field.gitlab.action_prompt_template.option.mentioned':
    'Mencionado — @bot em um comentário ou descrição',
  'channels.editor.field.gitlab.action_prompt_template.option.directly_addressed':
    'Endereçado Diretamente — comentário começa com @bot',
  'channels.editor.field.gitlab.action_prompt_template.option.assigned':
    'Atribuído — bot atribuído a uma issue ou PR',
  'channels.editor.field.gitlab.action_prompt_template.option.review_requested':
    'Revisão Solicitada — bot solicitado como revisor de PR',
  'channels.editor.field.gitlab.action_prompt_template.option.approval_required':
    'Aprovação Necessária — PR precisa de aprovação do bot',
  'channels.editor.field.gitlab.action_prompt_template.option.marked':
    'Marcado — alguém dá estrela no comentário/issue/PR do bot',
  'channels.editor.field.gitlab.action_prompt_template.option.build_failed':
    'Falha na construção — o pipeline CI/CD falha no branch/bot ou MR',
  'channels.editor.field.gitlab.action_prompt_template.option.unmergeable':
    'Não pode ser desfeito — o MR não pode mais ser desfeito (conflitos)',
  'channels.editor.field.gitlab.action_prompt_template.option.merge_train_removed':
    'Treino de fusão removido — o MR foi removido do treino de fusão',
  'channels.editor.field.email.address': 'Endereço de caixa de correio',
  'channels.editor.field.email.imapHost': 'Host IMAP',
  'channels.editor.field.email.imapUser': 'Usuário IMAP',
  'channels.editor.field.email.imapPassword': 'Senha IMAP',
  'channels.editor.field.email.smtpHost': 'Host SMTP',
  'channels.editor.field.email.smtpUser': 'Usuário SMTP',
  'channels.editor.field.email.smtpPassword': 'Senha SMTP',
  'channels.editor.field.email.folder': 'Pasta IMAP',
  'channels.editor.field.email.imapPort': 'Porta IMAP',
  'channels.editor.field.email.smtpPort': 'Porta SMTP',
  'channels.editor.field.email.imapSecure': 'TLS Implícito IMAP',
  'channels.editor.field.email.imapSecure.description':
    'Quando desativado, o STARTTLS é obrigatório.',
  'channels.editor.field.email.smtpSecure': 'TLS Implícito SMTP',
  'channels.editor.field.email.smtpSecure.description':
    'Quando desativado, o STARTTLS é obrigatório.',
  'channels.editor.field.email.proactiveRecipients': 'Receptores proativos',
  'channels.editor.field.email.proactiveRecipients.description':
    'Endereços explícitos sem domínio. Vazio desativa o envio proativo de e-mail.',
  'channels.editor.field.email.pollInterval': 'Intervalo de consulta (ms)',
  'channels.editor.field.email.maxMessageBytes':
    'Limite de tamanho da mensagem (bytes)',
  'channels.editor.field.email.maxAttachmentBytes':
    'Limite de tamanho do anexo (bytes)',
  'channels.editor.field.email.maxTextLength': 'Limite de caracteres de texto',
  'channels.editor.field.email.allowedUsers': 'Endereços de e-mail permitidos',
  'channels.editor.field.email.allowedUsers.description':
    'Endereços de caixa de correio separados por vírgula que podem iniciar conversas privadas.',
  'channels.editor.field.email.operators': 'Endereços de operadores de sessão',
  'channels.editor.field.email.operators.description':
    'Endereços de caixa de correio separados por vírgula que podem aprovar o uso de ferramentas e executar /cancel, /clear ou /loop em sessões compartilhadas.',
  'channels.editor.secret.environment': 'Armazenado no ambiente',
  'channels.editor.secret.stored': 'Armazenado com segurança',
  'channels.editor.secret.preserve': 'Manter',
  'channels.editor.secret.replace': 'Substituir',
  'channels.editor.secret.clear': 'Limpar',
  'channels.editor.secret.placeholder': (v) =>
    `Insira ${v?.label ?? 'segredo'}`,
  'channels.editor.secret.clearHint':
    'Esta credencial será removida quando você salvar.',
  'channels.editor.field.shared.outputMode': 'Modo de saída',
  'channels.editor.field.shared.outputMode.description':
    'Escolha um resultado final para a tarefa completa, cada resposta completa do assistente, ou a última mensagem de cada turno. O padrão é por turno: a resposta principal termina independentemente de atualizações em segundo plano. Aplica-se a cartões e mensagens comuns.',
  'channels.editor.field.shared.outputMode.option.per_task': 'Por tarefa',
  'channels.editor.field.shared.outputMode.option.per_response': 'Por resposta',
  'channels.editor.field.shared.outputMode.option.per_turn':
    'Por turno (padrão)',
  'channels.editor.field.shared.privatePolicy': 'Política de mensagens diretas',
  'channels.editor.field.dws.privatePolicy': 'Política de mensagens diretas',
  'channels.editor.field.dws.privatePolicy.description':
    'Define quais usuários podem iniciar tarefas de mensagem direta, notificação de documento e tarefas nativas de lista de afazeres.',
  'channels.editor.field.shared.privatePolicy.description':
    'Escolha quem pode iniciar uma conversa direta com este canal.',
  'channels.editor.field.shared.privatePolicy.option.disabled': 'Desativado',
  'channels.editor.field.shared.privatePolicy.option.pairing': 'Emparelhamento',
  'channels.editor.field.shared.privatePolicy.option.allowlist':
    'Lista permitida',
  'channels.editor.field.shared.privatePolicy.option.open': 'Aberto',
  'channels.editor.field.shared.allowedUsers': 'IDs de usuário permitidos',
  'channels.editor.field.shared.allowedUsers.description':
    'IDs de usuário estáveis separados por vírgula que podem iniciar conversas privadas sem pareamento.',
  'channels.editor.field.shared.groupPolicy': 'Política do grupo',
  'channels.editor.field.shared.groupPolicy.description':
    'Escolha quais conversas de grupo podem usar este canal.',
  'channels.editor.field.shared.groupPolicy.option.disabled': 'Desativado',
  'channels.editor.field.shared.groupPolicy.option.pairing': 'Pareamento',
  'channels.editor.field.shared.groupPolicy.option.allowlist':
    'Lista de permissões',
  'channels.editor.field.shared.groupPolicy.option.open': 'Aberto',
  'channels.editor.field.shared.allowedGroupIds': 'Grupos de acesso permitidos',
  'channels.editor.field.shared.allowedGroupIds.description':
    'IDs de chat ou repositório estáveis, separados por vírgula, permitidos a usar este canal.',
  'channels.editor.field.shared.allowedGroupIds.placeholder':
    'grupo-a, grupo-b',
  'channels.editor.field.shared.groupSenders': 'Quem pode falar nos grupos',
  'channels.editor.field.shared.groupSenders.description':
    'Aplica-se a todos os grupos admitidos. Defina um grupo diferente em configurações.json.',
  'channels.editor.field.shared.groupSenders.option.open':
    'Qualquer membro do grupo',
  'channels.editor.field.shared.groupSenders.option.allowlist':
    'Apenas membros listados',
  'channels.editor.field.shared.groupAllowedUsers':
    'IDs de membros do grupo permitidos',
  'channels.editor.field.shared.groupAllowedUsers.description':
    'IDs de usuário estáveis separados por vírgula que podem falar em grupos. Separados dos IDs de usuário permitidos para mensagens diretas.',
  'channels.editor.field.shared.groupAllowedUsers.placeholder':
    'user-a, user-b',
  'channels.editor.field.shared.operators': 'Operadores de sessão',
  'channels.editor.field.shared.operators.description':
    'IDs de usuário separados por vírgula que podem aprovar o uso de ferramentas e executar /cancel, /clear ou /loop em sessões compartilhadas. Deixe vazio para conceder nenhuma permissão de operador de sessão compartilhada.',
  'channels.editor.field.shared.sessionScope': 'Isolamento de conversa',
  'channels.editor.field.shared.sessionScope.description':
    'Escolha como as conversas compartilham o contexto persistente do agente.',
  'channels.editor.field.shared.sessionScope.option.user': 'Por usuário',
  'channels.editor.field.shared.sessionScope.option.thread':
    'Por thread (legado)',
  'channels.editor.field.shared.sessionScope.option.chat_thread':
    'Por chat ou tópico',
  'channels.editor.field.shared.sessionScope.option.single':
    'Compartilhar tudo',
  'channels.editor.field.shared.sessionScope.detail.user':
    'As mensagens do mesmo usuário continuam em uma única conversa; os usuários permanecem isolados uns dos outros.',
  'channels.editor.field.shared.sessionScope.detail.thread':
    'Preserva a roteação de thread legada usada por sessões de canal existentes.',
  'channels.editor.field.shared.sessionScope.detail.chat_thread':
    'As mensagens do mesmo grupo ou tópico compartilham uma única conversa; ideal para colaboração.',
  'channels.editor.field.shared.sessionScope.detail.single':
    'Todas as mensagens compartilham uma única conversa; ideal para canais de responsabilidade única do bot.',
  'channels.editor.field.shared.multiSession': 'Tarefas nomeadas',
  'channels.editor.field.shared.instructions': 'Instruções',
  'channels.editor.field.shared.instructions.description':
    'Orientações injetadas no contexto de cada sessão de canal. Alguns canais substituem suas próprias orientações padrão quando isso é definido.',
  'channels.editor.field.shared.multiSession.description':
    'Mantenha um catálogo separado de tarefas nomeadas com escopo de proprietário, em modo gerenciado por daemon.',
  'channels.editor.policy.disabled.title': 'Desativado',
  'channels.editor.policy.disabled.description':
    'Desativar conversas privadas.',
  'channels.editor.policy.allowlist.title': 'Lista de permissões',
  'channels.editor.policy.allowlist.description':
    'Somente os usuários listados podem iniciar conversas privadas.',
  'channels.editor.policy.pairing.title': 'Emparelhamento',
  'channels.editor.policy.pairing.description':
    'As pessoas recebem um código de emparelhamento e podem conversar depois que você aprovar.',
  'channels.editor.pairing.title': 'Solicitações de emparelhamento pendentes',
  'channels.editor.pairing.description':
    'Digite o código compartilhado antes de aprovar o acesso. As aprovações entram em vigor imediatamente; Salvar e Cancelar não as desfazem.',
  'channels.editor.pairing.subject.group': (v) =>
    `Grupo: ${v?.name ?? 'Desconhecido'}`,
  'channels.editor.pairing.requestedBy': (v) =>
    `Solicitado por ${v?.sender ?? 'Desconhecido'}`,
  'channels.editor.pairing.refresh': 'Atualizar solicitações de pareamento',
  'channels.editor.pairing.approve': 'Aprovar',
  'channels.editor.pairing.approveFor': (v) =>
    `Aprovar ${v?.sender ?? 'solicitar'}, código ${v?.code ?? ''}`,
  'channels.editor.pairing.approved': (v) =>
    `${v?.sender ?? 'Esta pessoa'} agora pode usar este canal.`,
  'channels.editor.pairing.error':
    'As solicitações de pareamento não foram atualizadas',
  'channels.editor.pairing.unavailable':
    'As solicitações de pareamento estão temporariamente indisponíveis. Tente novamente.',
  'channels.editor.pairing.retry': 'Tentar novamente',
  'channels.editor.pairing.empty.title': 'Nenhuma solicitação pendente',
  'channels.editor.pairing.empty.description':
    'Novas solicitações aparecem aqui depois que alguém envia uma mensagem para o bot.',
  'channels.editor.pairing.saveFirst.title':
    'Salve o modo de pareamento primeiro',
  'channels.editor.pairing.saveFirst.description':
    'As solicitações pendentes aparecerão aqui depois que este canal for salvo no modo de emparelhamento.',
  'channels.editor.pairing.approvals.title': 'Aprovações de pareamento',
  'channels.editor.pairing.approvals.description':
    'IDs de usuário e grupo aprovados por meio de emparelhamento para este canal.',
  'channels.editor.pairing.approvals.refresh':
    'Atualizar aprovações de pareamento',
  'channels.editor.pairing.approvals.revoke': 'Revogar',
  'channels.editor.pairing.approvals.revokeFor': (v) =>
    `Revogar ${v?.senderId ?? 'aprovação de pareamento'}`,
  'channels.editor.pairing.approvals.revoked': (v) =>
    `A aprovação de pareamento para ${v?.senderId ?? 'este remetente'} foi revogada.`,
  'channels.editor.pairing.approvals.error':
    'As aprovações de pareamento não foram atualizadas',
  'channels.editor.pairing.approvals.unavailable':
    'As aprovações de pareamento estão temporariamente indisponíveis. Tente novamente.',
  'channels.editor.pairing.approvals.empty.title':
    'Nenhuma aprovação de pareamento',
  'channels.editor.pairing.approvals.empty.description':
    'Os IDs de usuário e grupo aprovados aparecerão aqui.',
  'channels.editor.pairing.approvals.confirm.title': (v) =>
    `Revogar aprovação de pareamento para ${v?.senderId || 'this sender'}?`,
  'channels.editor.pairing.approvals.confirm.description':
    'Somente a aprovação criada por pareamento será removida. O acesso configurado na lista de canais não é alterado.',
  'channels.editor.pairing.approvals.confirm.action': 'Revogar aprovação',
  'channels.editor.pairing.allowlist.title': 'Lista de acesso configurada',
  'channels.editor.pairing.allowlist.description':
    'Os usuários da lista de acesso configurada continuam permitidos após uma aprovação de pareamento ser revogada.',
  'channels.editor.policy.open.title': 'Abrir',
  'channels.editor.policy.open.description':
    'Qualquer pessoa que consiga acessar o bot pode iniciar uma conversa.',
  'channels.editor.validation.required': (v) =>
    `${v?.label ?? 'Este campo'} é obrigatório.`,
  'channels.editor.validation.credential':
    'Insira um token ou habilite a autenticação local do GitHub CLI.',
  'channels.editor.validation.duplicate': 'Um canal com esse nome já existe.',
  'channels.editor.validation.invalidName':
    'Escolha um nome de instância diferente.',
  'channels.editor.validation.invalidGroupId':
    'Insira um ID de grupo diferente de __proto__, constructor ou prototype.',
  'channels.editor.validation.invalidRepoId':
    'Insira cada repositório como owner/repo.',
  'channels.editor.validation.invalidProjectPath':
    'Insira cada projeto como um caminho, por exemplo grupo/subgrupo/projeto.',
  'channels.editor.validation.conflictingRepoAliases':
    'Este canal lista o mesmo repositório duas vezes com configurações diferentes, grafado de forma diferente (por exemplo Owner/repo e owner/repo). Remova uma das entradas de settings.json antes de salvar.',
  'channels.editor.validation.conflictingProjectAliases':
    'Este canal lista o mesmo projeto duas vezes com configurações diferentes, grafado de forma diferente (por exemplo Group/Project e group/project). Remova uma das entradas de settings.json antes de salvar.',
  'channels.editor.validation.invalidGroupEntry': (v) =>
    `Este canal armazena uma entrada de grupo que não é um objeto: ${v?.repositories ?? ''}. O daemon recusa qualquer salvamento enquanto ela estiver lá, e o formulário não possui uma linha para ela. Corrija ou remova essa entrada em settings.json e recarregue o canal.`,
  'channels.editor.validation.invalidOption':
    'Remova valores que não estejam na lista permitida.',
  'channels.editor.validation.requiresUserScope':
    'Escolha "Pelo usuário" para isolamento de conversa ou desative "Tarefas nomeadas".',
  'channels.editor.validation.requiresBoundDeliveryForActions':
    'Ative "Entregar para Sessões Vinculadas" ou remova os modelos de ação.',
  'channels.editor.validation.requiresBoundDeliveryForWatchGate':
    'Ative "Enviar para Sessões Vinculadas" para exigir uma watch ativa.',
  'channels.editor.validation.repoFilterRequired':
    'Liste pelo menos um repositório, ou defina Filtro de Repositório como Desligado.',
  'channels.editor.validation.number': 'Insira um número válido.',
  'channels.editor.validation.outOfRange': (v) => {
    const lower =
      v?.minInclusive !== undefined
        ? `at least ${v.minInclusive}`
        : v?.min !== undefined
          ? `greater than ${v.min}`
          : undefined;
    if (lower !== undefined && v?.max !== undefined) {
      return `Insira um número ${lower} e no máximo ${v.max}.`;
    }
    if (v?.max !== undefined) return `Insira um número de no máximo ${v.max}.`;
    return `Insira um número ${lower ?? 'maior que 0'}.`;
  },
  'channels.editor.validation.policy': 'Escolha uma política de acesso.',
  'channels.editor.saveError': 'As alterações não foram salvas',
  'channels.editor.reloadLatest': 'Recarregar o mais recente',
  'channels.editor.cancel': 'Cancelar',
  'channels.editor.save': 'Salvar',
  'localControl.open': 'Acesso móvel',
  'localControl.expires': (v) =>
    `QR temporário · Válido por ${v?.seconds ?? ''}s · Atualiza automaticamente`,
  'localControl.expired': 'Código QR expirado. Obtendo um código novo…',
  'localControl.retry': 'Tentar novamente',
  'localControl.noNetwork':
    'Não há endereço de rede local disponível. Abra a Concha Web por meio de um endereço que seu celular consiga alcançar.',
  'localControl.securePairing':
    'Escaneie para conceder acesso até que este daemon reinicie.',
  'localControl.insecurePairing':
    'Escaneie para conceder acesso até que este daemon reinicie. O tráfego não é criptografado; use uma rede confiável.',
  'localControl.securePairingDynamic':
    'Escaneie para conceder acesso a este daemon. O dispositivo que escaneia permanece conectado até que o daemon reinicie ou a aba desse dispositivo seja fechada.',
  'localControl.insecurePairingDynamic':
    'Escaneie para conceder acesso a este daemon. O dispositivo que escaneia permanece conectado até que o daemon reinicie ou a aba desse dispositivo seja fechada. O tráfego não é criptografado; use uma rede confiável.',
  'localControl.disabledHint':
    'O Controle Local está desativado. Ative-o em Configurações para parear um celular na mesma rede.',
  'localControl.openSettings': 'Abrir configurações',
  'localControl.guide': 'Configuração de HTTPS e da tela inicial',
  'welcome.changeModel': '(/model para alterar)',
  'welcome.defaultModel': 'modelo desconhecido',
  'welcome.exitShellForSuggestion':
    'Saia do modo shell para usar uma sugestão de tarefa.',
  'welcome.modeHint': 'Shift+Tab ou /approval-mode',
  'welcome.placeholder':
    'Descreva uma tarefa ou use @ para referenciar um arquivo',
  'welcome.prompt': 'O que você gostaria de fazer?',
  'welcome.taskSuggestions': 'Sugestões de tarefas',
  'welcome.explore': 'Explorar o projeto',
  'welcome.explorePrompt':
    'Explique o que este projeto faz e aponte seus principais arquivos. Não altere nenhum arquivo.',
  'welcome.run': 'Como executar',
  'welcome.runPrompt':
    'Verifique a documentação e a configuração do projeto. Mostre-me como executá-lo localmente sem executar comandos ou alterar arquivos.',
  'welcome.titlePrefix': 'Bem-vindo a',
  'welcome.tipLabel': 'Dicas:',
  'browserNotifications.label': 'Notificações de tarefas',
  'browserNotifications.description':
    'Avise quando a conversa atual ou uma conversa em visual dividido terminar, falhar, precisar de aprovação ou aguardar sua resposta enquanto esta página está no espaço de trabalho ou desativada. Turnos concluídos mostram trechos do prompt e da resposta; lembretes de ação mostram o título da sessão e o status de espera. Salvo apenas para este site do navegador; a página deve permanecer aberta.',
  'browserNotifications.prompt': (v) => `Prompt: ${v?.text ?? ''}`,
  'browserNotifications.reply': (v) => `Resposta: ${v?.text ?? ''}`,
  'browserNotifications.completed': 'Esta rodada foi concluída.',
  'browserNotifications.failed':
    'Esta rodada falhou. Volte para ver os detalhes.',
  'browserNotifications.ended':
    'Esta rodada foi encerrada. Volte para verificar o resultado.',
  'browserNotifications.approval':
    'Esta sessão precisa da sua aprovação. Volte para revisar a solicitação.',
  'browserNotifications.question':
    'Esta sessão está aguardando sua resposta. Volte para responder.',
  'browserNotifications.allow': 'Permitir notificações',
  'browserNotifications.enable': 'Ativar notificações',
  'browserNotifications.helpEnabled': 'Habilitado para este site.',
  'browserNotifications.helpWaiting':
    'As notificações ainda não foram autorizadas.',
  'browserNotifications.helpWhen':
    'Enquanto esta página está no segundo plano ou você alterna para outra aba, receba lembretes quando o chat atual precisar de aprovação, aguardar sua resposta, terminar ou falhar. Clicar em uma notificação retorna ao chat sem aprovar ou responder.',
  'browserNotifications.helpSystem':
    'Se nenhum lembrete aparecer, siga os passos abaixo para verificar as notificações do sistema.',
  'browserNotifications.helpMac':
    'Abra Configurações do Sistema → Notificações. Selecione seu navegador (para o Chrome, verifique também o Google Chrome Helper (Alerts), se listado), ative as notificações e os banners/alertos de desktop. Verifique o Foco e se as notificações são permitidas durante o compartilhamento de tela.',
  'browserNotifications.helpWindows':
    'Abra Configurações → Sistema → Notificações (Windows 10: Notificações e ações). Ative as notificações e seu navegador, incluindo os banners de notificação. Desative Não me perturbe / Assistente de foco, ou permita que seu navegador passe pelas regras.',
  'browserNotifications.enabled': 'Habilitado.',
  'browserNotifications.disabled': 'Desativado.',
  'browserNotifications.waiting': 'Aguardando permissão do navegador.',
  'browserNotifications.denied':
    'As notificações estão bloqueadas. Permita-as nas configurações de site do seu navegador.',
  'browserNotifications.unavailable':
    'As notificações não estão disponíveis neste navegador ou contexto da página.',
  'browserNotifications.requesting': 'Aguardando sua permissão…',
  'browserNotifications.error':
    'Não foi possível habilitar ou exibir notificações. Verifique as configurações do seu navegador e do sistema.',
  'browserNotifications.temporary':
    'Esta configuração é salva apenas para a página atual.',
  'readAloud.play': 'Leia em voz alta',
  'readAloud.stop': 'Parar de ler',
  'readAloud.error.unsupported':
    'A leitura em voz alta não é suportada neste navegador.',
  'readAloud.error.noLocalVoice':
    'Não há voz local/offline disponível neste dispositivo. Instale uma voz do sistema operacional ou desative vozes exclusivas do local nas Configurações.',
  'readAloud.error.emptyText': 'Nada legível nesta mensagem.',
  'readAloud.error.synthesisFailed':
    'Não foi possível reproduzir a fala no momento.',
  'readAloud.settings.title': 'Leitura em voz alta',
  'readAloud.settings.description':
    'Fale em voz alta as respostas do assistente usando a fala do navegador ou do sistema operacional.',
  'readAloud.settings.saved': 'Salvo apenas para este site do navegador.',
  'readAloud.settings.localOnly': 'Apenas vozes locais / offline.',
  'readAloud.settings.localOnlyHint':
    'Mantenha o texto neste dispositivo usando apenas vozes do sistema locais.',
  'readAloud.settings.voice': 'Voz',
  'readAloud.settings.voiceAuto':
    'Automático (acompanhar o idioma da mensagem)',
  'readAloud.settings.voiceRemoteTag': 'online',
  'readAloud.settings.rate': 'Velocidade',
  'readAloud.settings.statusLocalCount': (v) =>
    `${v?.count ?? 0} vozes locais disponíveis.`,
  'readAloud.settings.statusLocalOne': '1 voz local disponível.',
  'readAloud.settings.statusNoLocal':
    'Nenhuma voz local detectada neste dispositivo.',
  'readAloud.settings.statusUnavailable':
    'A síntese de fala não está disponível neste navegador.',
  'readAloud.settings.temporary':
    'Esta preferência se aplica apenas a esta sessão.',
  'mcpApp.generatedUi.reset': 'Redefinir visualização',
  'mcpApp.generatedUi.reopen': 'Reabrir visualização interativa',
  'mcpApp.generatedUi.openElsewhere': 'Já aberto em outro lugar.',
  'mcpApp.generatedUi.reopenNotice':
    'A reabertura começa a partir do conteúdo original e de qualquer estado que a visualização salvou; outras interações são descartadas. Verifique primeiro a sessão original: o que já foi enviado não é cancelado nem reenviado automaticamente.',
  'mcpApp.generatedUi.resetNotice':
    'Redefinir limpa o estado que esta visualização salvou e começa a partir do conteúdo original. Verifique a sessão original primeiro: o que já foi enviado não é cancelado nem reenviado automaticamente.',
  'mcpApp.generatedUi.state.saving': 'Salvando…',
  'mcpApp.generatedUi.state.saved': 'Salvo nesta conversa',
  'mcpApp.generatedUi.state.stale':
    'Não salvo: esta visualização mudou em outro lugar. Atualize a página para carregar o estado mais recente.',
  'mcpApp.generatedUi.state.too_large':
    'Não salvo: o estado desta visualização é maior que 16 KiB.',
  'mcpApp.generatedUi.state.failed':
    'Não salvo: a sessão não conseguiu salvar o estado desta visualização.',
  'mcpApp.generatedUi.state.unavailable':
    'O estado salvo desta visualização não pôde ser carregado, então as alterações não foram salvas.',
  'mcpApp.generatedUi.effect.copied': 'Copiado para a área de transferência',
  'mcpApp.generatedUi.effect.copy-pending':
    'O navegador bloqueou a cópia. Use Copiar para tentar novamente.',
  'mcpApp.generatedUi.effect.downloaded': ({ name } = {}) =>
    `Download iniciado: ${name}`,
  'mcpApp.generatedUi.effect.refused': 'Não foi copiado nem baixado.',
  'mcpApp.generatedUi.effect.copy': 'Copiar',
  'mcpApp.generatedUi.modelUnavailable':
    'O serviço de modelo está indisponível. Tente novamente mais tarde.',
  'mcpApp.generatedUi.previousResult':
    'O serviço de modelo está indisponível. Exibindo o resultado anterior.',
  'mcpApp.generatedUi.unavailable':
    'As visualizações interativas estão desativadas para esta sessão, então apenas o resumo é exibido.',
  'mcpApp.generatedUi.replaced':
    'Uma versão mais nova substituiu esta visualização.',
  'mcpApp.generatedUi.goToNewer': 'Ir para a versão mais nova',
  'mcpApp.generatedUi.title': 'Visualização interativa',
  'mcpApp.generatedUi.contextTag': ({ title } = {}) =>
    `Valores da visualização interativa: ${title}`,
  'mcpApp.generatedUi.sentFrom': ({ title } = {}) => `Enviado por: ${title}`,
  'mcpApp.generatedUi.loading': 'Carregando a visualização interativa…',
  'mcpApp.loading': 'Carregando o App MCP…',
  'toolName.mcp__generated-ui__generated_ui_show': 'Visualização interativa',
  'mcpApp.message.title': 'Revisar mensagem do App',
  'mcpApp.message.description':
    'Este texto vem de um App MCP. Enviar inicia uma solicitação comum na sessão abaixo; as aprovações normais de ferramentas continuam valendo.',
  'mcpApp.message.server': 'Servidor',
  'mcpApp.message.resource': 'Recurso',
  'mcpApp.message.session': 'Sessão de destino',
  'mcpApp.message.receipt': 'Recebimento da mensagem',
  'mcpApp.message.send': 'Enviar para a sessão',
  'mcpApp.message.stopWaiting': 'Parar de aguardar o recebimento',
  'mcpApp.message.busy':
    'A sessão está ocupada. Aguarde ela terminar e envie a mensagem novamente.',
  'mcpApp.message.reviewing': 'Revise a mensagem completa antes de enviar.',
  'mcpApp.message.preparing':
    'Preparando a mensagem. Você ainda pode cancelar.',
  'mcpApp.message.dispatched':
    'Enviando. Aguardando a sessão confirmar o aceite.',
  'mcpApp.message.accepted':
    'A sessão aceitou este pedido. A análise pode ainda estar em andamento.',
  'mcpApp.message.cancelled': 'Cancelado antes do envio.',
  'mcpApp.message.expired':
    'Revisão expirou antes do envio. Solicite uma nova revisão no App.',
  'mcpApp.message.failed':
    'A mensagem não foi aceita. O texto fica salvo aqui.',
  'mcpApp.message.unknown':
    'A aceitação não pôde ser confirmada. Verifique a sessão original antes de enviar novamente. Este pedido não será reenviado automaticamente.',
  'voice.error.noVoiceDetected':
    'Nenhum som de voz detectado. Por favor, comece a falar.',
  'voice.noSpeech': 'Nenhum áudio de fala detectado.',
  'voice.stopDictation': 'Parar ditado',
  'voice.transcribing': 'Transcrevendo…',
  'voice.starting': 'Iniciando…',
  'voice.errorRetry': (v) =>
    `Erro de voz — clique para tentar novamente${v?.message ? `: ${v.message}` : ''}`,
  'voice.noSpeechRetry':
    'Nenhuma fala detectada — clique para tentar novamente',
  'voice.startDictation': 'Iniciar ditacao de voz',
  'voice.error': 'Erro de voz',
  'voice.dismissFeedback': 'Ignorar mensagem de voz',
  'voice.error.noModel':
    'Nenhum modelo de voz está configurado para este espaço de trabalho.',
  'voice.error.transcription': 'A transcrição de voz falhou. Tente novamente.',
  'voice.error.tooManySessions':
    'Muitas sessões de voz em andamento; tente novamente em breve.',
  'voice.error.microphoneBlocked':
    'Microfone bloqueado. Clique no ícone de câmera/trava na barra de endereços para permitir o microfone para este site e ative-o em Configurações do Sistema → Privacidade → Microfone, e depois tente novamente.',
  'voice.error.noMicrophone':
    'Nenhum microfone encontrado. Conecte um e tente novamente.',
  'voice.error.microphoneInUse':
    'O microfone está em uso por outro aplicativo. Feche-o e tente novamente.',
  'voice.error.unsupportedBrowser':
    'A captura de microfone não é suportada neste navegador.',
  'voice.error.insecureContext':
    'O microfone precisa de um contexto seguro — abra o Web Shell via localhost/127.0.0.1 ou https.',
  'voice.error.sampleRate': (v) =>
    `A taxa de áudio do navegador ${v?.actual} Hz não é a necessária ${v?.required} Hz.`,
  'voice.error.captureInterrupted':
    'Gravação interrompida. Verifique seu microfone e tente novamente.',
  'voice.error.startTimeout': 'A captura de voz expirou ao iniciar.',
  'voice.error.bufferLimit':
    'O limite do buffer de captura de voz foi atingido ao iniciar.',
  'voice.error.noResponse':
    'Nenhuma resposta do servidor. Verifique se o modelo de voz está em execução.',
  'voice.error.capacityUnavailable':
    'A capacidade de voz está temporariamente indisponível. Tente novamente em breve.',
  'voice.error.connectionClosed': (v) =>
    `A conexão de voz foi encerrada (código=${v?.code}, motivo=${v?.reason}).`,
  'voice.error.transcriptionTimeout': 'A transcrição expirou o tempo limite.',
  'voice.error.finalize': 'Falha ao finalizar a transcrição de voz.',
  'voice.error.sessionTimeLimit': 'A sessão de voz excedeu o tempo limite.',
  'voice.error.recordingTooLong':
    'A gravação é muito longa para transcrição (máx. ~5 minutos).',
  'voice.error.queueLimit':
    'O áudio de voz em fila excedeu o limite de memória.',
  'voice.closeReason.none': 'nenhum motivo fornecido',
  'voice.closeReason.busy': 'serviço de voz ocupado',
  'voice.closeReason.connectionLimit': 'limite de conexões atingido',
  'voice.closeReason.serverShutdown': 'servidor desligando',
  'voice.closeReason.workspaceRemoved': 'espaço de trabalho removido',
  'voice.closeReason.trustChanged':
    'As configurações de confiança do espaço de trabalho foram alteradas',
  'voice.closeReason.runtimeChanged':
    'O runtime do espaço de trabalho foi reconfigurado',
  'voice.closeReason.voiceError': 'A transcrição de voz falhou',
  'voice.closeReason.unknown': 'Motivo desconhecido',
  'composerAdd.shell.label': 'Executar comando',
  'composerAdd.shell.exitLabel': 'Sair do modo shell',
  'composerAdd.shell.description': 'Executar um comando de shell diretamente',
  'composerAdd.shell.chipLabel': 'Shell',
  'composerAdd.shell.exitHint': 'Esc / Backspace para sair',
  'composerAdd.shell.cwd': (v) => `Diretório de trabalho: ${v?.cwd ?? ''}`,
  'composerShell.attachmentsUnsupported':
    'Remova anexos antes de executar um comando de shell.',
  'composerShell.busy':
    'Espere a resposta atual terminar antes de executar um comando de shell.',
  'live.feed.unsupported': 'Apenas capturas de tela sob demanda',
  'live.feed.idle': 'Tela pronta para sua chamada',
  'live.feed.starting': 'Conectando a tela ao vivo…',
  'live.feed.streaming': 'Tela ao vivo · faça perguntas sobre o que você vê',
  'live.feed.stopped': 'Tela ao vivo parada',
  'live.feed.error':
    'O compartilhamento da tela falhou. Compartilhe novamente para tentar novamente.',
  'live.more': 'Mais',
  'live.captions': 'Legendas',
  'live.feed.keepOpen':
    'Mantenha esta página aberta e clique em abrir para compartilhar a tela ao vivo.',
  'live.title': 'Voz ao vivo',
  'live.open': 'Abrir Voz ao vivo',
  'live.manage': 'Gerenciar Voz ao vivo ativo',
  'live.readyDescription':
    'O Qwen Live Host e todas as permissões necessárias estão prontos.',
  'live.setupDescription':
    'Instale o Qwen Live Host e conclua todas as permissões antes que a Voz ao Vivo possa iniciar.',
  'live.noFallback':
    'Este daemon só suporta a Voz ao Vivo por meio do Qwen Live Host; ele nunca recorre a um modo reduzido sem Appshot.',
  'live.shortcutHint': (v) => `Atalho global: ${v?.shortcut ?? ''}`,
  'live.browser.connect': 'Fale neste navegador',
  'live.browser.connecting': 'Conectando o microfone…',
  'live.browser.requirement.host': 'Esta aba do navegador',
  'live.browser.level': 'Nível do microfone',
  'live.browser.levelMuted': 'Microfone desativado',
  'live.browser.levelDropping':
    'O microfone está ativo, mas o áudio não está chegando ao daemon',
  'live.browser.requirement.runtime': 'Tempo de execução ao vivo',
  'live.browser.takeOver': 'Assumir o controle nesta aba',
  'live.browser.disconnect': 'Soltar o microfone',
  'live.browser.setupDescription':
    'Use esta aba do navegador como microfone e alto-falante para o Live Voice.',
  'live.browser.readyDescription':
    'Esta aba é o microfone e alto-falante para o Live Voice.',
  'live.browser.otherTabDescription':
    'Outra aba do Web Shell é o microfone e alto-falante para o Live Voice.',
  'live.browser.headphonesHint':
    'Fones de ouvido dão o melhor resultado: eles mantêm a resposta fora do microfone.',
  'live.browser.startScreenShare': 'Compartilhar tela',
  'live.browser.stopScreenShare': 'Parar de compartilhar tela',
  'live.browser.sharing': 'Tela compartilhada',
  'live.browser.sharingNamed': (v) => `${v?.target ?? 'Tela'}`,
  'live.browser.screenRequested':
    'A Qwen pediu para ver sua tela. Compartilhe uma para que ela possa visualizar.',
  'live.browser.lookedAtScreen': 'A Qwen olhou para sua tela.',
  'live.browser.closed.occupied':
    'Outro endpoint de Voz ao Vivo já está conectado.',
  'live.browser.closed.supersededNative':
    'O Qwen Live Host assumiu a Voz ao Vivo desta aba.',
  'live.browser.closed.supersededTab':
    'Outra aba do Web Shell assumiu a Voz ao Vivo.',
  'live.browser.closed.refused':
    'A Voz ao Vivo está desativada, ou este espaço de trabalho não é confiável.',
  'live.browser.closed.microphone': 'Não foi possível abrir o microfone.',
  'live.browser.mic.blocked':
    'Microfone bloqueado. Permita o acesso ao microfone para este site nas configurações do seu navegador e no dispositivo, e tente novamente.',
  'live.browser.mic.missing':
    'Nenhum microfone compatível encontrado. Conecte ou selecione um microfone e tente novamente.',
  'live.browser.mic.busy':
    'O microfone pode estar ocupado. Feche outros aplicativos ou abas que o estejam usando e tente novamente.',
  'live.browser.mic.insecure':
    'O acesso ao microfone exige uma página segura. Acesse o Web Shell via HTTPS ou, no mesmo dispositivo, via localhost ou 127.0.0.1.',
  'live.browser.mic.unsupported':
    'Este navegador não suporta captura de áudio. Atualize-o ou tente outro navegador.',
  'live.browser.mic.sampleRate': (v) =>
    `A taxa de amostragem de áudio do navegador é ${v?.actual} Hz. O Live Voice requer ${v?.required} Hz. Tente outro navegador ou dispositivo de áudio.`,
  'live.browser.mic.audioInit':
    'Não foi possível iniciar o áudio. Verifique seus dispositivos de áudio e tente novamente.',
  'live.browser.closed.lost': 'A conexão da Voz ao Vivo foi perdida.',
  'settings.liveShortcut.capture': 'Atalho de atalho',
  'settings.liveShortcut.clear': 'Limpar',
  'settings.liveShortcut.off': 'Desativado',
  'settings.liveSetup.title': 'Qwen Live',
  'settings.liveSetup.experimental': 'Experimental',
  'settings.liveSetup.description':
    'Converse com o Qwen de qualquer lugar neste Mac com voz em tempo real, Appshot e transferência de tarefas.',
  'settings.liveSetup.browserDescription':
    'Converse com o Qwen usando voz em tempo real e transferência de tarefas, com este navegador como microfone e alto-falante.',
  'settings.liveSetup.enable': 'Ativar Qwen Live',
  'settings.liveSetup.apiKey': 'Chave da API DashScope Realtime API',
  'settings.liveSetup.apiKeyPlaceholder': 'Insira uma chave da API DashScope',
  'settings.liveSetup.apiKeyReplace': 'Insira uma nova chave para substituí-la',
  'settings.liveSetup.keyFromModel':
    'O modelo selecionado usa a chave de API da configuração do provedor do modelo.',
  'settings.liveSetup.keyFromEnv': (v) =>
    `Lê da variável de ambiente ${v?.env ?? ''} do modelo selecionado.`,
  'settings.liveSetup.keyFromEnvMissing': (v) =>
    `O modelo selecionado lê sua chave de ${v?.env ?? ''}, que não está definida no ambiente do daemon.`,
  'settings.liveSetup.model': 'Modelo Realtime',
  'settings.liveSetup.modelHint':
    'Escolha “Outro id de modelo…” para usar qualquer modelo Realtime.',
  'settings.liveSetup.modelCustom': 'Outro id de modelo…',
  'settings.liveSetup.endpoint': 'Ponto de extremidade Realtime',
  'settings.liveSetup.endpointUnchanged':
    'Inalterado — mantenha o endpoint salvo',
  'settings.liveSetup.endpointHint':
    'A URL base compatível com a OpenAI da região da sua chave ou domínio dedicado. Limpe o campo para usar o padrão (Pequim).',
  'settings.liveSetup.endpointFromRoute':
    'Segue a URL base da rota modelProviders do modelo selecionado.',
  'settings.liveSetup.voice': 'Voz',
  'settings.liveSetup.voiceHint':
    'Nome de voz do modelo selecionado. É verificado com o provedor quando a Voz Viva está ativada.',
  'settings.liveSetup.appliesNextCall': 'Aplica-se à próxima chamada.',
  'settings.liveSetup.configured': 'Configurado',
  'settings.liveSetup.notConfigured': 'Obrigatório',
  'settings.liveSetup.save': 'Salvar',
  'settings.liveSetup.removeKey': 'Remover atalho',
  'settings.liveSetup.shortcut': 'Atalho global',
  'settings.liveSetup.host': 'Anfitrião Qwen Live',
  'settings.liveSetup.openHost': 'Abrir anfitrião',
  'settings.liveSetup.retry': 'Tentar novamente',
  'settings.liveSetup.permission.microphone': 'Microfone',
  'settings.liveSetup.permission.accessibility': 'Acessibilidade',
  'settings.liveSetup.permission.screenRecording': 'Gravação de tela',
  'settings.liveSetup.permissionHint':
    'Resolva quaisquer solicitações de permissão pendentes no Qwen Live Host. O Live permanece indisponível até que todas as permissões estejam prontas.',
  'settings.liveSetup.requirement.ready': 'Pronto',
  'settings.liveSetup.requirement.missing': 'Faltando',
  'settings.liveSetup.requirement.denied': 'Não permitido',
  'settings.liveSetup.requirement.unavailable': 'Indisponível',
  'settings.liveSetup.requirement.checking': 'Verificando',
  'settings.liveSetup.install.missing': 'Aguardando instalação',
  'settings.liveSetup.install.checking': 'Verificando instalação…',
  'settings.liveSetup.install.downloading': 'Baixando Host assinado…',
  'settings.liveSetup.install.verifying': 'Verificando assinatura e checksum…',
  'settings.liveSetup.install.installing': 'Instalando…',
  'settings.liveSetup.install.launching': 'Abrindo Host…',
  'settings.liveSetup.install.installed': 'Instalado',
  'settings.liveSetup.install.error': 'Configuração precisa de atenção',
  'settings.liveSetup.confirmTitle': 'Ativar Qwen Live experimental?',
  'settings.liveSetup.confirmDescription':
    'O Qwen Code vai baixar, verificar, instalar e abrir o aplicativo Qwen Live Host assinado. Em seguida, o macOS vai pedir permissão para Microfone, Acessibilidade e Gravação de Tela.',
  'settings.liveSetup.conflict':
    'As configurações foram alteradas em outro lugar enquanto você editava. Seu rascunho não foi salvo. Carregue as configurações mais recentes e revise suas alterações antes de salvar.',
  'settings.liveSetup.reloadSettings':
    'Descartar rascunho e carregar configurações mais recentes',
  'settings.liveSetup.keyRemovalPending': 'A tecla será removida ao salvar',
  'settings.liveSetup.undoRemoveKey': 'Desfazer remoção',
  'settings.liveSetup.cancel': 'Cancelar',
  'settings.liveSetup.confirm': 'Ativar e instalar',
  'live.providerConfig':
    'Verifique o modelo e a chave de API nas Configurações do espaço de trabalho antes de iniciar uma chamada.',
  'live.refresh': 'Atualizar status',
  'live.startOrResume': 'Iniciar ou retomar',
  'live.newConversation': 'Nova conversa',
  'live.stop': 'Parar transmissão ao vivo',
  'live.muteInput': 'Silenciar microfone',
  'live.unmuteInput': 'Desativar o silenciamento do microfone',
  'live.muteOutput': 'Silenciar caixas de som',
  'live.unmuteOutput': 'Desativar o silenciamento do alto-falante',
  'live.state.unavailable': 'Chat de voz indisponível',
  'live.state.idle': 'Pronto para conversa por voz',
  'live.state.starting': 'Preparando conversa por voz…',
  'live.state.listening': 'Ouvindo',
  'live.state.thinking': 'Pensando',
  'live.state.speaking': 'Falando',
  'live.state.stopping': 'Parando…',
  'live.state.error': 'Chat de voz encerrado',
  'live.requirement.host': 'Qwen Live Host',
  'live.requirement.microphone': 'Microfone',
  'live.requirement.accessibility': 'Acessibilidade',
  'live.requirement.screenRecording': 'Gravação de tela',
  'live.requirement.audioInput': 'Entrada de áudio',
  'live.requirement.audioOutput': 'Saída de áudio',
  'live.requirement.globalShortcut': 'Atalho global',
  'live.requirement.appshot': 'Appshot',
  'live.requirement.provider': 'Fornecedor de tempo real',
  'live.requirementState.ready': 'Pronto',
  'live.requirementState.missing': 'Faltando',
  'live.requirementState.denied': 'Não permitido',
  'live.requirementState.unavailable': 'Indisponível',
  'live.requirementState.checking': 'Verificando',
  'collab.codex.scope': 'Somente esta mensagem · Pode ler arquivos do projeto',
  'collab.codex.unavailable':
    'Codex indisponível · Instale ou atualize a CLI local',
  'collab.codex.invalid':
    'Selecione o @codex primeiro, depois insira texto simples nesta sessão.',
  'agents.description':
    'Gerencie definições reutilizáveis de agentes para tarefas, Times de Agentes e colaboração com @ no chat.',
  'collab.elapsed.seconds': (v) => `${v?.count ?? 0} segundos`,
  'collab.elapsed.minutes': (v) =>
    `${v?.minutes ?? 0} min ${v?.seconds ?? 0} s`,
  'collab.run.queued': (v) =>
    `${v?.agent} está na fila e começa quando estiver disponível`,
  'collab.run.queuedBehind': (v) =>
    `${v?.agent} foi enfileirado, ${v?.count} na frente`,
  'collab.run.stopping': (v) => `Parando ${v?.agent}…`,
  'collab.run.stalled': (v) =>
    `${v?.agent} não apresentou nenhum progresso por ${v?.elapsed}. Pode estar travado.`,
  'collab.run.stop': 'Parar',
  'collab.remote.openSession': 'Abrir sessão',
  'collab.remote.recentMessages': 'Mensagens recentes do Host do Agente',
  'collab.remote.unavailable':
    'A sessão remota não está disponível nesta conexão.',
  'collab.remote.empty': 'Ainda não há mensagens.',
  'collab.run.retry': 'Tentar novamente',
  'collab.run.retrying': 'Tentando…',
  'collab.run.dismiss': 'Desprezar',
  'collab.run.pendingRecord':
    'Esta resposta aparecerá no chat quando a resposta atual for concluída.',
  'collab.session.working': (v) => `${v?.agent} está trabalhando…`,
  'collab.session.thinking': (v) => `${v?.agent} está pensando…`,
  'collab.session.awaitingApproval': (v) =>
    `${v?.agent} está aguardando sua aprovação`,
  'collab.session.offline': (v) =>
    `O tempo de execução do ${v?.agent} está offline`,
  'collab.session.cancelled': (v) => `O ${v?.agent} foi parado`,
  'collab.session.stopAll': 'Parar todos os agentes',
  'collab.squad.new': 'Nova equipe',
  'collab.squad.empty': 'Nenhuma equipe ainda.',
  'collab.squad.name': 'Nome',
  'collab.squad.nameHint': 'Chamado como @name em conversas',
  'collab.squad.calledAs': (v) => `Chamado como @${v?.name} em conversas`,
  'collab.squad.description': 'Descrição (opcional)',
  'collab.squad.instructions': 'Instruções para o líder (opcional)',
  'collab.squad.leader': 'Líder',
  'collab.squad.leads': 'líderes',
  'collab.squad.leaderPick': 'Escolha um líder',
  'collab.squad.members': 'Membros',
  'collab.squad.role': 'Função (opcional)',
  'collab.squad.save': 'Salvar equipe',
  'collab.squad.edit': 'Editar',
  'collab.squad.retire': 'Remover',
  'collab.squad.retireConfirm': (v) =>
    `Remover o grupo "${v?.name}"? Ele mantém seu histórico e não recebe novas tarefas.`,
  'collab.squad.retired': 'Removido',
  'collab.squad.needsLeader': 'Precisa de um novo líder',
  'collab.squad.leaderPaused': 'Líder está pausado',
  'collab.squad.summary': (v) => `Líder ${v?.leader} · ${v?.count} membro(s)`,
  'collab.squad.engagement': (v) => `Time ${v?.squad}`,
  'collab.squad.memberWorking': 'em andamento',
  'collab.squad.memberReplied': 'respondeu',
  'collab.squad.leaderDeciding': 'decidindo',
  'collab.mention.squad': 'Equipe',
  'collab.mention.noSession':
    'Não foi possível iniciar uma sessão para esta mensagem. Tente novamente.',
  'collab.runtime.addTitle': 'Adicionar um runtime',
  'collab.runtime.addDescription':
    'Deixe outro computador executar agentes Qwen Code neste espaço de trabalho.',
  'collab.runtime.replaceTitle': (v) => `Substitua ${v?.name}`,
  'collab.runtime.replaceDescription': (v) =>
    `Substitua ${v?.name} por um novo host usando um comando de entrada único.`,
  'collab.runtime.replaceEffects':
    'Depois que o novo host se registrar, as credenciais antigas são revogadas e as vinculações do agente são movidas para o novo host. Executar ou cancelar tarefas no host antigo falha; resultados já em finalização são preservados.',
  'collab.runtime.replaceRecovery': (v) =>
    `Retomar a substituição de ${v?.name} (${v?.id}). A expiração do link não cancela a substituição pendente nem desfaz vinculações migradas. Se o comando expirar, crie um comando novo aqui e execute-o na máquina de substituição.`,
  'collab.runtime.refreshReplacement': 'Atualizar comando de substituição',
  'collab.runtime.methodCommand': 'Execute um comando lá',
  'collab.runtime.methodExisting': 'Tenho o endereço e o token dele',
  'collab.runtime.address':
    'O endereço deste computador, como o outro computador o vê',
  'collab.runtime.addressHint':
    'O outro computador se conecta para fora neste endereço, então ele só precisa ser acessível a partir dali.',
  'collab.runtime.loopbackHint':
    'localhost só funciona neste computador. Use seu endereço de rede (por exemplo, http://192.168.1.8:4170) para que o outro computador consiga alcançá-lo.',
  'collab.runtime.generate': 'Criar comando de entrada',
  'collab.runtime.runThis':
    'No outro computador, execute isto na pasta do projeto:',
  'collab.runtime.noQwen':
    'Qwen Code não está instalado lá? Isso também funciona:',
  'collab.runtime.copy': 'Copiar',
  'collab.runtime.copied': 'Copiado',
  'collab.runtime.expires': (v) =>
    `O link funciona uma vez e expira em ${v?.minutes ?? 0} min.`,
  'collab.runtime.httpHint':
    'Ele usa HTTP simples, então use-o apenas em uma rede em que você confie.',
  'collab.runtime.waiting': 'Aguardando a conexão…',
  'collab.runtime.waitingFor': (v) =>
    `${v?.seconds ?? 0} segundo(s) até agora. Isso se atualiza sozinho quando se conecta.`,
  'collab.runtime.closeKeepLink': 'Fechar (o link continua funcionando)',
  'collab.runtime.connected': (v) => `${v?.name} está conectado`,
  'collab.runtime.replaced': (v) =>
    `${v?.oldName} foi substituído por ${v?.name}`,
  'collab.runtime.replaceCompleted':
    'As credenciais antigas foram revogadas e as vinculações de agente foram migradas. Execuções antigas ativas foram encerradas; resultados já em finalização foram preservados.',
  'collab.runtime.offers': (v) => `Ofertas ${v?.programs}`,
  'collab.runtime.done': 'Pronto',
  'collab.runtime.createAgentOn': (v) => `Crie um agente em ${v?.name}`,
  'collab.runtime.remoteUrl': 'Seu endereço do Qwen Code',
  'collab.runtime.remoteToken': 'Seu token de acesso',
  'collab.runtime.remoteCwd': 'Pasta do projeto nesse computador',
  'collab.runtime.program': 'Programa',
  'collab.runtime.allowHttp':
    'Permitir HTTP simples (somente redes confiáveis; token e tarefas não são criptografados)',
  'collab.runtime.connect': 'Conectar',
  'collab.share.title': (v) => `Compartilhar ${v?.name}`,
  'collab.share.description':
    'Qualquer pessoa com o token pode enviar este trabalho para este agente via A2A. Ele roda onde estiver atribuído, no espaço de trabalho desse runtime, com suas instruções e ferramentas atuais. Alterações posteriores — incluindo movê-lo entre este computador e um runtime conectado — valem para as permissões já emitidas.',
  'collab.share.copy': 'Copiar',
  'collab.share.copied': 'Copiado',
  'collab.share.done': 'Pronto',
  'collab.share.create': 'Criar link',
  'collab.share.endpoint': 'Ponto final A2A',
  'collab.share.token': 'Token',
  'collab.share.try': 'Testar',
  'collab.share.once':
    'O token é exibido apenas agora; revogue-o aqui a qualquer momento.',
  'collab.share.onceUntil': (v) =>
    `O token é exibido apenas agora. Ele expira em ${v?.date}; revogue-o aqui a qualquer momento.`,
  'collab.share.loopback':
    'Este endereço só funciona neste computador. Abra o Web Shell por meio de um endereço acessível pelo solicitante e, em seguida, crie o compartilhamento.',
  'collab.share.active': (v) => `Compartilhamentos ativos (${v?.count ?? 0})`,
  'collab.share.until': (v) => `até ${v?.date}`,
  'collab.share.revoke': 'Revogar',
  'collab.agent.share': 'Compartilhar',
  'collab.tabs.agents': 'Agentes',
  'collab.tabs.squads': 'Esquadrões',
  'collab.tabs.runtime': 'Temporadas',
  'collab.tabs.agentsHint':
    'Agentes são colegas de equipe que você cria. Cada um roda em uma temporada com um programa. Mencione um agente em qualquer conversa para trazê-lo; ele pode trazer outros.',
  'collab.tabs.runtimeHint':
    'Temporadas são os computadores em que os agentes rodam: esta, e quaisquer outras que se juntaram por um link.',
  'collab.tabs.squadsHint':
    'Um esquadrão tem um líder e os agentes a quem ele distribui tarefas. Mencione o esquadrão em qualquer chat e o líder divide o trabalho e dá retorno.',
  'collab.agent.new': 'Novo agente',
  'collab.agent.roles': 'Modelos de papel',
  'collab.agent.mentionIt': 'Mencionar no chat',
  'collab.agent.more': (v) => `Mais ações para ${v?.name}`,
  'collab.agent.configure': 'Configurar',
  'collab.agent.pause': 'Pausar',
  'collab.agent.resume': 'Retomar',
  'collab.agent.retire': 'Remover',
  'collab.agent.retireConfirm': (v) =>
    `Remover ${v?.name}? Não exige mais trabalho. Suas mensagens permanecem, e seu nome continua reservado para que ninguém mais publique como ele.`,
  'collab.agent.joins': (v) => `Junta-se à equipe de ${v?.project}.`,
  'collab.agent.nameHelp':
    'Aparece nas conversas. Mencione-o com @nome para trazê-lo à tona.',
  'collab.agent.role': 'Comece por um papel',
  'collab.agent.roleNone': 'Sem papel',
  'collab.agent.roleHint':
    'Um papel de .qwen/agents fornece instruções básicas e ferramentas; o que você escrever abaixo a ele se soma.',
  'collab.agent.instructions': 'Instruções de trabalho (opcional)',
  'collab.agent.instructionsHint':
    'Do que é responsável e como deve devolver os resultados.',
  'collab.agent.description':
    'Quando outros agentes devem incluí-lo? (opcional)',
  'collab.agent.concurrency': 'Conversas ao mesmo tempo',
  'collab.agent.concurrencyInvalid':
    'As conversas ao mesmo tempo devem estar entre 1 e 8.',
  'collab.agent.runsOn': 'Executa em',
  'collab.agent.thisComputer': 'Este computador',
  'collab.agent.cwdUnknown': 'Pasta ainda não informada',
  'collab.agent.hostPersona':
    'Agentes remotos usam o modelo do runtime e suas instruções aqui. O papel local e as sobrescritas de modelo não estão disponíveis.',
  'collab.agent.runsOnHint':
    'Um runtime unido funciona em sua própria pasta, exibida sob seu nome. Os arquivos aqui não são copiados para lá.',
  'collab.agent.programLocal': 'Executa apenas em um runtime unido',
  'collab.agent.programMissing': 'Não encontrado neste runtime',
  'collab.error.dispatchAfterSave': (v) =>
    `A alteração foi salva, mas o processamento em segundo plano falhou: ${v?.error}`,
  'collab.agent.afterCreate':
    'Ele começa a funcionar quando você o menciona em uma conversa.',
  'collab.noWorkspace':
    'Abra um espaço de trabalho para trabalhar com agentes.',
  'collab.agent.empty':
    'Ainda não há agentes. Crie um e depois o marque com @ em qualquer conversa.',
  'collab.runtime.localNote':
    'Este computador. Seus agentes rodam neste espaço de trabalho com o Qwen Code.',
  'collab.runtime.remoteNote':
    'Outro computador que se juntou a este espaço de trabalho. Os agentes atribuídos a ele rodam lá.',
  'collab.runtime.programs': 'Programas',
  'collab.runtime.empty': 'Ainda não há runtime.',
  'collab.runtime.emptyHint':
    'Adicione um runtime para permitir que outro computador execute agentes, depois crie um agente nele.',
  'collab.runtime.badAddress':
    'Insira um endereço como http://192.168.1.8:4170.',
  'collab.run.failed': (v) => `${v?.agent} parou com um erro`,
  'collab.run.steps': (v) => `Passos de ${v?.agent}`,
  'collab.mention.provider': 'Agentes',
  'collab.mention.newAgent': 'Novo agente…',
  'collab.mention.noAttachments':
    'Anexos ainda não podem ser enviados a um agente. Envie texto para começar.',
  'collab.mention.rosterUnavailable':
    'Não foi possível carregar a lista de agentes. Tente novamente.',
  'collab.agentStatus.idle': 'Inativo',
  'collab.agentStatus.working': 'Trabalhando',
  'collab.agentStatus.offline': 'Runtime fora do ar',
  'collab.agentStatus.error': 'Precisa de atenção',
  'collab.agentStatus.paused': 'Pausado',
  'collab.agentStatus.retired': 'Aposentada',
  'collab.sharedThreads': 'Colaboração de agentes',
  'collab.approval.title': (v) => `${v?.agent} deseja executar uma ferramenta`,
  'collab.agent.waiting': (v) => `${v?.count} aguardando`,
  'collab.form.cancel': 'Cancelar',
  'collab.config.description': 'Função',
  'collab.config.descriptionHint':
    'Por exemplo: revise o código e reporte problemas ao líder',
  'collab.config.instructions': 'Instruções',
  'collab.config.instructionsHint':
    'Como trabalhar e o que entregar. As instruções não ampliam o acesso às ferramentas.',
  'collab.config.agentType': 'Modelo de função',
  'collab.config.workspaceDefault': 'Padrão do espaço de trabalho',
  'collab.config.model': 'Modelo',
  'collab.config.maxRuns': 'Conversas ao mesmo tempo',
  'collab.config.note':
    'Deixe um campo em branco para usar o padrão do modelo de papel.',
  'collab.config.save': 'Salvar',
  'collab.agentStatus.online': 'On-line',
  'collab.config.runtimes': 'Executa em',
  'collab.config.runtimesHint':
    'Sem máquina selecionada, este computador o executa.',
  'collab.runtime.folder': 'Pasta de trabalho',
  'collab.runtime.agents': 'Agentes',
  'collab.runtime.running': 'Em execução',
  'collab.runtime.queued': 'Fila de execução',
  'collab.runtime.technical': 'Detalhes técnicos',
  'collab.runtime.id': (v) => `ID do runtime: ${v?.id}`,
  'collab.runtime.sessions': (v) => `Sessões: ${v?.count}`,
  'collab.runtime.lastSeen': (v) => `Último batimento: ${v?.time}`,
  'collab.runtime.replace': 'Substituir Host',
  'collab.runtime.remove': 'Remover',
  'collab.runtime.removeConfirm': (v) =>
    `Remover “${v?.name}”? Os agentes atribuídos apenas a ele serão movidos para este computador, e suas execuções ativas serão encerradas.`,
  'collab.runtime.methodJoin': 'Unir-se a um coordenador',
  'collab.runtime.joinDescription':
    'Torne este computador um runtime de outro Qwen Code: cole o link de junção e o token exibidos abaixo em Runtimes › Adicionar runtime.',
  'collab.runtime.joinLink': 'Link de junção',
  'collab.runtime.joinToken': 'Token de junção',
  'collab.runtime.joinBadLink':
    'Isso não é um link de junção. Parece https://host:4170/join/<workspace>.',
  'collab.runtime.joinConnected': (v) =>
    `Este computador se juntou ao ${v?.server} como runtime.`,
  'collab.runtime.notSavedHere': (v) =>
    `Este computador se juntou, mas não conseguiu salvar a conexão, então não se reconectará após uma reinicialização ou recarregamento do espaço de trabalho${v?.error ? `: ${v.error}` : ''}.${v?.recorded === 'true' ? ' Execute o mesmo comando de união novamente para salvá-lo.' : ''}`,
  'collab.runtime.notSavedThere': (v) =>
    `Esse computador se conectou, mas não conseguiu salvar a conexão, então não vai se reconectar após uma reinicialização ou uma recarga do espaço de trabalho${v?.error ? `: ${v.error}` : '.'}`,
  'collab.runtime.joinTimedOut': (v) =>
    `Sem resposta do daemon desse computador${v?.error ? ` (${v.error})` : ''}. Ele pode ainda estar se unindo: verifique no coordenador. Se não se uniu, tente a mesma união novamente: se o daemon registrou o token dessa união, siga em frente; um token que ele recusa precisa de um novo.`,
  'collab.runtime.joinFailed': (v) =>
    `A união deste computador: ${v?.error ?? ''}`,
  'collab.runtime.connectingHint':
    'Conectando um runtime… Ações que saem desta página aguardam até que ela termine.',
  'collab.runtime.joinNeedsHttp':
    'Este link de join usa HTTP simples. Marque “Permitir HTTP simples” se esta rede for confiável, ou use um link HTTPS.',
  'collab.runtime.joinCli': 'Ou a partir de um terminal neste computador:',
  'appearance.title': 'Aparência',
  'appearance.shared': 'Modo de cor da CLI',
  'appearance.sharedHint':
    'Aplica-se ao terminal. Este navegador usa seu próprio modo de cor.',
  'appearance.mode': 'Modo de cor',
  'appearance.system': 'Seguir sistema',
  'appearance.light': 'Claro',
  'appearance.dark': 'Escuro',
  'appearance.inherited': 'Seguindo o sistema',
  'appearance.current': 'Modo atual',
  'appearance.theme': 'Tema',
  'appearance.themeHint':
    'Escolha um pré-definido e depois ajuste as cores e as fontes.',
  'appearance.graphite-light': 'Grafite Suave',
  'appearance.classic-light': 'Branco Clássico',
  'appearance.qwen-dark': 'Qwen Escuro',
  'appearance.ink-dark': 'Azul Ink',
  'appearance.accent': 'Cor de destaque',
  'appearance.accentHint': 'Destacar a seleção e o foco do teclado.',
  'appearance.default': 'Padrão',
  'appearance.blue': 'Azul',
  'appearance.green': 'Verde',
  'appearance.violet': 'Violeta',
  'appearance.amber': 'Âmbar',
  'appearance.background': 'Segundo plano',
  'appearance.backgroundHint': 'Definir o segundo plano da conversa.',
  'appearance.foreground': 'Primeiro plano',
  'appearance.foregroundHint': 'Definir a cor do texto principal.',
  'appearance.colorFormat': 'Use uma cor de seis dígitos, como #336699.',
  'appearance.contrastLight':
    'Para texto legível, escolha um segundo plano mais claro ou texto mais escuro.',
  'appearance.contrastDark':
    'Para texto legível, escolha um segundo plano mais escuro ou texto mais claro.',
  'appearance.font': 'Fonte',
  'appearance.fontHint': 'Escolha uma fonte para menus e controles.',
  'appearance.sans': 'Sistema',
  'appearance.serif': 'Seriada',
  'appearance.mono': 'Monoespaçada',
  'appearance.mobileBrandName': 'Exibir o nome da marca no aplicativo',
  'appearance.mobileBrandNameHint':
    'Exibir o nome ao lado do logotipo da barra lateral.',
  'appearance.advanced': 'Avançada',
  'appearance.reset': 'Restaurar tema atual',
  'appearance.inherit': 'Restaurar para o modo do sistema',
  'appearance.care':
    'O modo de cuidado sobrescreve cores personalizadas para melhor contraste.',
  'settings.invalidBrandName': 'Use no máximo 80 caracteres.',
  'settings.invalidBrandLogoPath':
    'Use o formato brand/team.svg. Comece o nome do arquivo com uma letra ou número e use apenas A–Z, a–z, 0–9, - ou _.',
  'settings.label.ui.brand.name': 'Nome da marca',
  'settings.description.ui.brand.name':
    'Nome exibido no Web Shell (até 80 caracteres). Limpar para restaurar o nome padrão.',
  'settings.label.ui.brand.logoPath': 'Logotipo da marca',
  'settings.description.ui.brand.logoPath':
    'Insira um caminho como brand/team.svg. O arquivo SVG (até 32 KiB) deve estar diretamente na pasta brand/ ao lado do arquivo de configurações do usuário no servidor. Limpar para restaurar o logotipo padrão.',
  'settings.label.ui.allowedApprovalModes': 'Modos de aprovação do Web Shell',
  'settings.description.ui.allowedApprovalModes':
    'Por padrão, o Web Shell oferece os modos padrão, edição automática, automática e yolo. Uma lista vazia ([]) esconde todas as opções. As configurações do espaço de trabalho têm precedência sobre as configurações do host; as configurações do espaço de trabalho são ignoradas. Isso afeta apenas as opções exibidas, não o modo atual nem as permissões do backend.',
  'settings.label.model.reasoningEffort': 'Esforço de raciocínio padrão',
  'settings.description.model.reasoningEffort':
    'Aplica-se a modelos sem um nível de esforço salvo. Cada provedor o mapeia para um nível suportado. Deixe não definido para usar o padrão do modelo ou do provedor.',
  'settings.label.worktree.defaultForNewSessions':
    'Usar árvore de trabalho por padrão para novas sessões',
  'settings.description.worktree.defaultForNewSessions':
    'Em espaços de trabalho Git confiáveis, o Web Shell usa como padrão criar uma árvore de trabalho isolada ao enviar a primeira mensagem. Desative para usar o ramo atual por padrão. Isso não afeta seleções explícitas nem a API do daemon.',
  'settings.label.ui.hideTips': 'Esconder dicas',
  'settings.description.ui.hideTips': 'Esconder dicas úteis na interface.',
  'settings.label.general.outputLanguage': 'Idioma: Saída do modelo',
  'settings.description.general.outputLanguage':
    'Idioma em que o modelo responde. Deixe vazio para seguir o idioma da sua entrada (automático). As alterações reescrevem o output-language.md da sessão e se aplicam à sessão em execução.',
  'settings.placeholder.general.outputLanguage': 'auto (segue a entrada)',
  'settings.option.general.outputLanguage.useCustom': (v) =>
    `Use "${v?.value ?? ''}"`,
  'settings.label.experimental.generatedUi': 'Interface gerada',
  'settings.description.experimental.generatedUi':
    'Moque visualizações interativas da Interface Gerada embutida em sessões locais compatíveis, como o Web Shell. Ativado por padrão. Desativá-lo afeta todas as sessões em execução de uma vez; uma sessão iniciada com ele desativado deve ser recriada para ativá-lo.',
  'settings.label.experimental.goalStages': 'Etapas de objetivo',
  'settings.description.experimental.goalStages':
    'Habilitar rastreamento de etapas com escopo de sessão persistente (task_create/task_update/task_list) para Objetivos de longa duração e exibir o progresso das etapas, resumos, entregáveis e controles de continuidade no painel Workflow do Web Shell. Desativado por padrão; coexiste com experimental.sessionWorkflow. Aplica-se imediatamente às novas sessões do Web Shell; sessões em execução e a CLI precisam reiniciar.',
  'settings.description.general.showSessionRecap':
    'Mostrar automaticamente um resumo expansivo de duas linhas com "onde você parou" acima do compositor ao retornar de um período afastado. Desativado por padrão. Use /recap para acionar manualmente, independentemente dessa configuração.',
  'settings.models.editWindow': 'Limite de janelas do provedor',
  'settings.modelPreferences.contextWindow': 'Janela de contexto',
  'settings.modelPreferences.tokens': 'tokens',
  'settings.modelPreferences.invalidWindow': (v) =>
    `Digite um número inteiro de 1 a ${v?.tokens ?? ''}.`,
  'settings.modelPreferences.alwaysOn': 'Sempre ligado',
  'settings.modelPreferences.providerDefault': 'Padrão do modelo',
  'settings.modelPreferences.inherit': 'Restaurar herdado',
  'settings.modelPreferences.source.system': 'Política',
  'settings.modelPreferences.source.user': 'Usuário',
  'settings.modelPreferences.source.workspace': 'Espaço de trabalho',
  'settings.modelPreferences.appliesNextTurn':
    'Essas alterações passam a valer a partir da próxima rodada em todas as tarefas que seguirem os padrões, incluindo tarefas existentes.',
  'settings.modelPreferences.saveFailed':
    'Não foi possível salvar as preferências do modelo',
  'settings.modelPreferences.retry': 'Tentar novamente',
  'settings.modelPreferences.catalogChanged':
    'O catálogo de modelos mudou. Recarregue os modelos para revisar suas alterações.',
  'settings.modelPreferences.reload': 'Recarregar modelos',
  'settings.modelPreferences.unsavedIndicator': 'Alterações não salvas',
  'settings.modelPreferences.unsavedDialogTitle':
    'Alterações não salvas nas configurações padrão do modelo',
  'settings.modelPreferences.unsavedDialogDescription':
    'Você tem alterações não salvas nas configurações padrão do modelo. Ao sair agora, elas serão descartadas.',
  'settings.modelPreferences.continueEditing': 'Continuar editando',
  'settings.modelPreferences.discardChanges': 'Descartar alterações',
  'settings.models.windowHint':
    'Deixe em branco para inferir o limite a partir do ID do modelo. Sessões existentes precisam reiniciar para usar o novo limite.',
  'settings.models.windowSaved':
    'Salvo. Reinicie as sessões existentes para aplicar.',
  'settings.models.externalChangeNotice':
    'Esta configuração foi atualizada em outro local. Suas edições foram mantidas — revise antes de salvar.',
  'settings.models.saved': 'Salvo',
  'model.setCompaction': 'Definir modelo de compactação',
  'settings.label.advisorModel': 'Modelo de conselheiro',
  'settings.label.fastModel': 'Modelo rápido',
  'settings.label.modelFallbacks': 'Alternativas de Modelo',
  'settings.option.serve.newSessionModel.default': 'Model padrão',
  'settings.option.serve.newSessionModel.last-used': 'Último utilizado',
  'settings.option.serve.newSessionModel.inherit': 'Sessão atual',
  'settings.option.serve.subSessionModel.default': 'Model padrão',
  'settings.option.serve.subSessionModel.inherit': 'Model atual do canal',
  'settings.option.serve.newSessionModel.unavailable':
    'Canal indisponível — selecione outro',
  'settings.option.serve.subSessionModel.unavailable':
    'Canal indisponível — selecione outro',
  'settings.label.serve.newSessionModel': 'Modelo da nova sessão',
  'settings.description.serve.newSessionModel':
    'Para novas threads do Web Shell sem um modelo explícito. As sessões existentes permanecem inalteradas.',
  'settings.label.serve.subSessionModel': 'Modelo da sub-sessão',
  'settings.description.serve.subSessionModel':
    'Escolha um canal fixo ou herde o modelo pai confirmado. Seleções explícitas têm prioridade.',
  'settings.label.serve.newSessionEffort':
    'Esforço de raciocínio da nova sessão',
  'settings.description.serve.newSessionEffort':
    'Para novas threads do Web Shell sem um esforço explícito. Níveis não suportados são limitados ao modelo de destino.',
  'settings.option.serve.newSessionEffort.default': 'Padrão do modelo',
  'settings.option.serve.newSessionEffort.last-used': 'Último utilizado',
  'settings.option.serve.newSessionEffort.inherit': 'Sessão atual',
  'settings.option.serve.newSessionEffort.lowest':
    'Menor (desativado se suportado)',
  'settings.option.serve.newSessionEffort.balanced': 'Equilibrado',
  'settings.option.serve.newSessionEffort.highest': 'Maior suportado',
  'settings.option.serve.newSessionEffort.none': 'Desativado',
  'settings.option.serve.newSessionEffort.low': 'Baixo',
  'settings.option.serve.newSessionEffort.medium': 'Médio',
  'settings.option.serve.newSessionEffort.high': 'Alto',
  'settings.option.serve.newSessionEffort.xhigh': 'Extra alto',
  'settings.option.serve.newSessionEffort.max': 'Máximo',
  'settings.label.serve.subSessionEffort': 'Esforço de raciocínio da subsessão',
  'settings.description.serve.subSessionEffort':
    'Esforço de raciocínio padrão para sub-sessões delegadas. Níveis não suportados são limitados ao modelo de destino.',
  'settings.option.serve.subSessionEffort.default': 'Padrão (herda do local)',
  'settings.option.serve.subSessionEffort.model-default': 'Padrão do modelo',
  'settings.option.serve.subSessionEffort.inherit': 'Esforço atual do pai',
  'settings.option.serve.subSessionEffort.lowest':
    'Menor (desativado se suportado)',
  'settings.option.serve.subSessionEffort.balanced': 'Equilibrado',
  'settings.option.serve.subSessionEffort.highest': 'Maior suportado',
  'settings.option.serve.subSessionEffort.none': 'Desativado',
  'settings.option.serve.subSessionEffort.low': 'Baixo',
  'settings.option.serve.subSessionEffort.medium': 'Médio',
  'settings.option.serve.subSessionEffort.high': 'Alto',
  'settings.option.serve.subSessionEffort.xhigh': 'Extra Alto',
  'settings.option.serve.subSessionEffort.max': 'Máximo',
  'settings.label.compactionModel': 'Modelo de compactação',
  'settings.label.videoModel': 'Modelo de vídeo',
  'settings.description.videoModel':
    'Escolha um modelo de geração de vídeo configurado com seu próprio protocolo e chave de API.',
  'settings.label.imageModel': 'Modelo de imagem',
  'settings.label.voiceModel': 'Modelo de voz',
  'settings.label.general.voice.enabled': 'Ditacao de voz',
  'settings.description.general.voice.enabled':
    'Use HTTPS ou localhost. Permita acesso ao microfone quando você ditar pela primeira vez no prompt.',
  'settings.dictation.chooseModel':
    'Escolha um Modelo de Voz antes de ativar a ditado.',
  'settings.dictation.realtime': 'Em tempo real',
  'settings.dictation.batch': 'Após a gravação',
  'settings.label.general.voice.mode': 'Controles de voz',
  'settings.description.general.voice.mode':
    'Segure e solte, ou toque uma vez para iniciar e outra para parar.',
  'settings.option.general.voice.mode.hold': 'Segure para falar',
  'settings.option.general.voice.mode.tap': 'Toque para alternar',
  'settings.label.general.voice.language': 'Idioma de ditado',
  'settings.description.general.voice.language':
    'Insira um código de idioma (ex.: en ou zh). Deixe em branco para detecção automática.',
  'settings.dictation.auto': 'Automático',
  'settings.description.advisorModel':
    'Modelo usado para revisar o progresso recente da conversa. Deixe vazio para usar o modelo principal.',
  'settings.description.compactionModel':
    'Modelo usado para compactação de conversa. Deixe vazio para usar o modelo principal (recomendado para compartilhamento de cache de prompt).',
  'settings.description.imageModel':
    'Modelo usado para geração de imagens. Adicione um modelo personalizado com o propósito de Geração de imagem, depois selecione-o aqui.',
  'settings.description.voiceModel':
    'Modelo usado para transcrição de voz. Adicione um modelo personalizado com o propósito de Transcrição de voz, depois selecione-o aqui.',
  'settings.category.Review': 'Revisar',
  'settings.category.Archived': 'Conversas arquivadas',
  'settings.category.Desktop': 'Área de trabalho',
  'desktopConversations.title': 'Pasta de conversas',
  'desktopConversations.description':
    'Pasta onde as conversas independentes mantêm seus arquivos de trabalho. Escolha uma pasta local fora do iCloud para manter esses arquivos fora do armazenamento do iCloud. Sem pasta escolhida, aplica-se o padrão do daemon.',
  'desktopConversations.warning':
    'Alterar a pasta reinicia o Qwen Code. Conversas existentes permanecem na pasta antiga — nada é movido ou excluído — e apenas novas conversas usam a nova pasta.',
  'desktopConversations.daemonDefault': 'Padrão do daemon',
  'desktopConversations.default': 'Padrão',
  'desktopConversations.choose': 'Escolher pasta…',
  'desktopConversations.reset': 'Usar padrão',
  'desktopConversations.loading': 'Carregando…',
  'desktopConversations.loadFailed':
    'Não foi possível ler a configuração da pasta Conversations.',
  'desktopConversations.restarting':
    'Salvo. O Qwen Code está reiniciando com a nova pasta.',
  'desktopConversations.changeFailed': 'Não foi possível alterar a pasta',
  'settings.title': 'Configurações',
  'settings.loading': 'Carregando configurações...',
  'settings.empty': 'Nenhuma configuração disponível.',
  'settings.footer':
    '↑↓ Navegar  Enter Alternar  Tab Escopo  r Recarregar  ESC Fechar',
  'settings.footer.edit': 'Enter Salvar  ESC Cancelar',
  'settings.footer.theme': '↑↓ Navegar  Escolher  ESC Voltar',
  'settings.scope.user': 'Usuário',
  'settings.scope.workspace': 'Espaço de trabalho',
  'settings.scope.browser': 'Este navegador',
  'settings.scope.daemon': 'Daemon',
  'settings.scope.desktop': 'Área de trabalho',
  'settings.scope.workspaceFileHint':
    'Salvo neste espaço de trabalho (.qwen/settings.json).',
  'settings.scope.userFileHint':
    'Salvo globalmente para todos os espaços de trabalho (~/.qwen/settings.json).',
  'settings.scope.noWorkspaceSettingsInCategory':
    'As configurações desta categoria só podem ser configuradas no escopo de Usuário.',
  'settings.scope.noSettingsInCategory':
    'Nenhuma configuração configurável nesta categoria.',
  'settings.scope.switchToUser': 'Alternar para configurações de Usuário',
  'settings.search.placeholder': 'Buscar configurações…',
  'settings.search.ariaLabel': 'Buscar configurações',
  'settings.search.clear': 'Limpar busca',
  'settings.search.clearFilters': 'Limpar filtros',
  'settings.search.resultsCount': (v) => {
    const count = Number(v?.count ?? 0);
    return count === 1
      ? '1 configuração correspondente'
      : `${count} configurações correspondentes`;
  },
  'settings.search.noResults':
    'Nenhuma configuração corresponde à sua busca ou filtro atual.',
  'settings.filter.modifiedOnly': 'Modificado apenas',
  'settings.filter.noModified': (v) =>
    `Nenhuma configuração possui sobrescritas em ${v?.scope ?? ''}.`,
  'settings.value.on': 'LIGADO',
  'settings.value.off': 'Desligado',
  'settings.value.unset': 'Não definido',
  'settings.action.edit': 'Editar',
  'settings.action.select': 'Selecionar',
  'settings.action.save': 'Salvar',
  'settings.action.reset': 'Redefinir',
  'settings.reset.ariaLabel': (v) =>
    `Redefinir a sobrescrita do ${v?.label ?? ''}`,
  'settings.reset.unsupported':
    'Redefinir sobrescritas exige um daemon mais recente.',
  'settings.source.default': 'Padrão',
  'settings.source.inherited': (v) => `Herdado de ${v?.scope ?? ''}`,
  'settings.source.overriddenIn': (v) => `Sobrescrito em ${v?.scope ?? ''}`,
  'settings.defaultValue': (v) => `Padrão: ${v?.value ?? ''}`,
  'settings.modifiedIn': (v) => `(Modificado em ${v?.scope ?? ''})`,
  'settings.alsoModifiedIn': (v) => `(Também modificado em ${v?.scope ?? ''})`,
  'settings.invalidNumber': 'Número inválido',
  'settings.label.context.autoCompactThreshold':
    'Limiar de Compactação Automática',
  'settings.description.context.autoCompactThreshold':
    'Limite superior para compactação automática de contexto, de 1% (0,01) a 100% (1). O valor padrão é 85% (0,85). Janelas de contexto menores podem compactar mais cedo para deixar espaço para o resumo.',
  'settings.autoCompactThreshold.invalid': (v) =>
    `Insira um percentual entre ${v?.min ?? ''} e ${v?.max ?? ''}.`,
  'settings.invalidInteger': 'O valor deve ser um número inteiro.',
  'settings.numberOutOfRange': (v) =>
    `O valor deve estar entre ${v?.min ?? ''} e ${v?.max ?? ''}.`,
  'settings.numberTooSmall': (v) =>
    `O valor deve ser de pelo menos ${v?.min ?? ''}.`,
  'settings.numberTooLarge': (v) =>
    `O valor deve ser no máximo ${v?.max ?? ''}.`,
  'settings.tightenOnlyHint':
    'O espaço de trabalho só pode apertar a configuração do usuário, não afrouxá-la.',
  'settings.requiresRestart':
    'Essa alteração exige uma reinicialização para surtir efeito.',
  'settings.requiresRestartHint': 'Reinício necessário',
  'settings.requiresRestartItems': (v) => `Pendente: ${v?.items ?? ''}`,
  'settings.localControl.title': 'Controle local',
  'settings.localControl.description':
    'Continue esta sessão do Qwen Code em um telefone na mesma rede confiável.',
  'settings.localControl.on': 'Ligado',
  'settings.localControl.off': 'Desligado',
  'settings.localControl.network': 'Rede local',
  'settings.localControl.selectNetwork': 'Escolha uma rede',
  'settings.localControl.qr': 'Código QR de Controle Local',
  'settings.localControl.enable': 'Ativar Controle Local',
  'settings.localControl.disable': 'Desconectar acesso do telefone',
  'settings.localControl.explicitPick': 'Nomeado na inicialização do daemon',
  'settings.localControl.encrypted': 'Criptografado',
  'settings.localControl.unencrypted':
    'Não criptografado — apenas redes confiáveis; reative após alterações na rede',
  'settings.localControl.awake': 'Este Mac permanecerá ativo',
  'settings.localControl.maySleep': 'Este Mac pode adormecer',
  'settings.localControl.urlRedacted':
    'A URL de pareamento não é exibida aqui porque este daemon não possui um token de bearer. Ela foi impressa no terminal onde o daemon está em execução — faça o pareamento de lá.',
  'settings.localControl.openDaemonStatus': 'Status do daemon',
  'settings.localControl.openConnections': 'Acesso remoto e conexões',
  'settings.localControl.openInSettings':
    'Abrir Controle Local nas Configurações',
  'settings.models.title': 'Modelos',
  'settings.models.sessionDefaults': 'Padrões de sessão',
  'settings.models.auxiliary': 'Modelos auxiliares',
  'settings.models.media': 'Multimídia',
  'settings.models.advanced': 'Configurações avançadas',
  'settings.models.refresh': 'Atualizar',
  'settings.models.refreshModels': 'Atualizar modelos',
  'settings.models.count': (v) =>
    v?.count === 1 ? '1 modelo' : `${v?.count ?? 0} modelos`,
  'settings.models.current': 'Atual',
  'settings.models.currentSummary': (v) => `Atual: ${v?.model ?? ''}`,
  'settings.models.switchBlocked':
    'A troca de modelos está temporariamente indisponível enquanto a sessão está carregando ou sincronizando.',
  'settings.models.switchOtherWorkspace':
    'A troca de modelos se aplica ao espaço de trabalho da sessão ativa. Abra uma sessão neste espaço de trabalho para trocar o modelo dele.',
  'settings.models.welcomePreselectHint':
    'Seleciona o modelo pré-selecionado para sua próxima nova sessão; o settings.json não é atualizado até que uma sessão seja iniciada.',
  'settings.models.filter': 'Filtrar modelos',
  'settings.models.noMatches': 'Nenhum modelo corresponde ao filtro.',
  'settings.models.actions': 'Ações do modelo',
  'settings.models.otherWorkspaceNotice':
    'Exibindo os modelos do espaço de trabalho selecionado. As adições, exclusões e edições dos limites de janela do provedor, bem como os padrões por modelo abaixo, aplicam-se a este espaço de trabalho; selecionar o modelo de chat atual permanece no espaço de trabalho ativo.',
  'settings.models.deleteTitle': (v) => `Excluir ${v?.model ?? ''}?`,
  'settings.models.deleteDescription':
    'O modelo foi removido da sua configuração e não poderá mais ser selecionado.',
  'settings.models.deleteScopeFile': 'Arquivo de configuração',
  'settings.models.deleteImpactTitle': 'Também limpo ou atualizado ao excluir:',
  'settings.models.deleteImpactActiveModel':
    'Modelo ativo atual (a seleção será limpa)',
  'settings.models.deleteImpactFallbacks': (v) =>
    `${v?.label ?? ''} (removido da lista de backup)`,
  'settings.models.defaults': 'Padrões do modelo',
  'settings.models.name': 'Nome do modelo',
  'settings.models.thinking': 'Raciocínio',
  'settings.models.modified': (v) => `${v?.count ?? 0} modificado`,
  'settings.models.contextShort': (v) => `${v?.tokens ?? ''} contexto`,
  'settings.models.endpoint': 'Ponto de extremidade',
  'settings.models.edit': 'Editar',
  'settings.models.save': 'Salvar configurações',
  'settings.modelPreferences.windowHint': (v) =>
    `Deixe em branco para herdar. Limite de ${v?.tokens ?? ''} tokens.`,
  'settings.models.credentialEnv': 'Nome da variável de ambiente',
  'settings.models.add': '+ Adicionar Modelo',
  'settings.models.addRole': (v) => `Adicionar ${v?.role ?? ''}`,
  'settings.models.saveAndUse': 'Salvar e usar',
  'settings.models.chooseSaved':
    'Salvo. Selecione um modelo na lista para usá-lo.',
  'settings.models.addDisabled':
    'A adição de modelos está desativada pelo host.',
  'settings.models.providerConfiguration': 'Configuração do provedor',
  'settings.models.providerWarningsTitle': 'Avisos de configuração do provedor',
  'settings.models.editConfiguration': 'Editar configuração',
  'settings.models.modelId': 'ID do modelo',
  'settings.models.modelIdRequired': 'O ID do modelo não pode estar vazio.',
  'settings.models.modelIdTooLong':
    'O ID do modelo não pode exceder 256 caracteres.',
  'settings.models.invalidModelId':
    'O ID do modelo não pode conter caracteres de controle.',
  'settings.models.modelIdNotBare':
    'O ID do modelo deve ser um identificador simples (sem vírgula, palavra reservada ou prefixo de provedor).',
  'settings.models.modelIdSubscriptionLocked':
    'O ID do modelo não pode ser alterado para modelos de assinatura Qwen.',
  'settings.models.displayName': 'Nome de exibição',
  'settings.models.wireApi': 'Conectar API',
  'settings.models.wireApi.chatCompletions': 'Completions de chat',
  'settings.models.wireApi.responses': 'API de Respostas',
  'settings.models.purpose': 'Finalidade',
  'settings.models.purpose.fast': 'Rápido',
  'settings.models.purpose.vision': 'Visão',
  'settings.models.purpose.realtime': 'Tempo real',
  'settings.models.badge.fast': 'Rápido',
  'settings.models.badge.vision': 'Visão',
  'settings.models.badge.image': 'Imagem',
  'settings.models.badge.voice': 'Voz',
  'settings.models.badge.realtime': 'Voz ao vivo',
  'settings.models.visionCapableHint': 'Aceita entrada de imagem',
  'settings.models.purposeNotSelectable': (v) =>
    `Configurado apenas para ${v?.purpose ?? ''} — não pode ser selecionado como modelo de chat atual.`,
  'settings.models.scope': 'Escopo',
  'settings.models.invalidBaseUrl':
    'Insira uma URL http(s) sem credenciais, parâmetros de consulta ou fragmentos.',
  'settings.models.envKeyTooLong':
    'Os nomes de variáveis de ambiente não podem exceder 128 caracteres.',
  'settings.models.savedReference': 'Mantenha a referência salva da chave',
  'settings.models.workspaceEndpoint':
    'Este ponto de extremidade do espaço de trabalho precisa de um ID de espaço de trabalho antes da região.',
  'settings.models.invalidEnvKey':
    'Use um nome de variável de ambiente que comece com uma letra ou sublinhado (A-Z, 0-9, _).',
  'settings.models.invalidVoiceWireApi':
    'A transcrição de voz requer Chat Completions da OpenAI.',
  'settings.models.saveFailed': 'Falha ao salvar a configuração do modelo',
  'settings.models.testConnection': 'Testar conexão',
  'settings.models.testingConnection': 'Testando…',
  'settings.models.testSaveFirst':
    'Salve as alterações antes de testar a conexão.',
  'settings.models.testConnected': (v) =>
    v?.latencyMs !== undefined ? `Conectado (${v.latencyMs} ms)` : 'Conectado',
  'settings.models.testFailed': 'Falha no teste de conexão',
  'settings.models.runtime': 'Tempo de execução',
  'settings.models.savedConfiguration': 'Configuração salva',
  'settings.models.ambiguousWindow':
    'Várias configurações compartilham este caminho. A janela de contexto dele não pode ser editada aqui.',
  'settings.models.delete': 'Excluir',
  'settings.models.cancel': 'Cancelar',
  'settings.models.empty': 'Nenhum modelo configurado ainda.',
  'settings.models.loading': 'Carregando modelos…',
  'settings.models.deleteFailed': 'Falha ao excluir modelo',
  'settings.models.runtimeSyncFailed':
    'A alteração foi salva, mas as sessões em execução não puderam ser atualizadas. Reinicie o qwen serve antes de usar a lista atualizada de modelos.',
  'model.autoVision': 'Seleção automática',
  'model.capability.vision': 'Visão',
  'model.capability.audio': 'Áudio',
  'settings.models.fallbacks.title': 'Modeles de reserva',
  'settings.models.fallbacks.hint': (v) =>
    `Escolha até ${v?.max ?? 3}; tentados em ordem quando o modelo principal está sobrecarregado.`,
  'settings.models.fallbacks.confirm': 'Confirmar',
  'settings.models.fallbacks.empty': 'Nenhum modelo selecionável.',
  'settings.models.fallbacks.saveFailed': 'Falha ao salvar modelos de reserva',
  'settings.models.fallbacks.limitReached': (v) =>
    `Máximo de ${v?.max ?? 3} modelos de reserva selecionados; desmarque um para escolher outro.`,
  'settings.models.fallbacks.selectedOrder': 'Ordem dos modelos de reserva',
  'settings.models.fallbacks.moveUp': (v) =>
    `Mover ${v?.model ?? ''} para cima`,
  'settings.models.fallbacks.moveDown': (v) =>
    `Mover ${v?.model ?? ''} para baixo`,
  'settings.models.fallbacks.remove': (v) => `Remover ${v?.model ?? ''}`,
  'settings.corrupted': (v) =>
    `O arquivo de configurações foi corrompido${v?.recovered === 'true' ? ' (recuperado do backup)' : ''}`,
  'settings.label.ui.chatWidth': 'Largura do chat',
  'settings.description.ui.chatWidth':
    'Largura do conteúdo do chat exclusivo do frontend. Armazenado neste navegador.',
  'settings.arrowKeyHistory.label': 'Histórico de conversas com as setas',
  'settings.arrowKeyHistory.description':
    'Pressione Up ou Down na caixa de mensagem para recuperar comandos anteriores. Salvo neste navegador.',
  'settings.arrowKeyHistory.disabledByHost':
    'O aplicativo anfitrião desativou a recuperação de histórico por teclas de seta.',
  'settings.label.ui.enableFollowupSuggestions':
    'Ativar Sugestões de Acompanhamento',
  'settings.description.ui.enableFollowupSuggestions':
    'Sugira os próximos passos após a resposta do Daemon no escopo selecionado, independentemente do resumo. O envio normal envia apenas seu rascunho.',
  'settings.label.ui.followupSuggestionCount':
    'Quantidade de Sugestões de Acompanhamento',
  'settings.description.ui.followupSuggestionCount':
    '1 (padrão): sugestão inline. 2–3: lista abaixo da resposta. Selecione uma sugestão para adicioná-la ao seu rascunho sem enviar. Uma vez pode sobrescrever essas configurações.',
  'settings.option.ui.chatWidth.1000': 'Regular',
  'settings.option.ui.chatWidth.wide': 'Muito largo',
  'settings.label.visionModel': 'Modelo de Visão',
  'settings.description.visionModel':
    'Model com suporte a imagens usado como ponte de visão. Deixe vazio para selecionar automaticamente.',
  'model.setVisionTimeout': 'Definir Tempo de Expiração da Ponte de Visão',
  'model.invalidOption': (v) =>
    `Opção inválida "/model": "${v?.option ?? ''}".`,
  'model.invalidVisionTimeout': (v) =>
    `Valor inválido para --timeout "${v?.value ?? ''}". Use um número inteiro positivo de segundos, como 60, 60s ou 90000ms.`,
  'settings.label.worktree.cleanArchived':
    'Limpar Worktrees de Sessões Arquivadas',
  'settings.description.worktree.cleanArchived':
    'Quando true e worktree.maxRetained for 0, as varreduras de retenção ainda removem worktrees de sessão arquivadas elegíveis. Worktrees de sessão fixadas, vinculadas a cron e sessões que possuem um PR de revisão aberto permanecem protegidas. As worktrees de sessões ativas permanecem intactas enquanto worktree.maxRetained for 0. Não tem efeito quando worktree.maxRetained for maior que 0, onde as worktrees arquivadas já são recuperadas.',
  'settings.label.serve.sessionPrWatch.actions':
    'Modelos de prompt para ação de PR',
  'settings.description.serve.sessionPrWatch.actions':
    'Modelos de prompt personalizados indexados pelo evento de PR e por um papel opcional. Compartilhados pela entrega automática de PR e pela barra de sugestões de PR do compositor; aplicados imediatamente sem reiniciar. Escopo apenas do usuário.',
  'settings.markdownSelectionActions.title': 'Ações de seleção de Markdown',
  'settings.markdownSelectionActions.description':
    'Personalize os botões de ação rápida exibidos ao selecionar texto em pré-visualizações de Markdown.',
  'settings.markdownSelectionActions.labelPlaceholder':
    'Rótulo do botão (ex.: Simplificar)',
  'settings.markdownSelectionActions.prefixPlaceholder':
    'Prefixo de prompt (ex.: Simplifique este: )',
  'settings.markdownSelectionActions.add': 'Adicionar ação',
  'settings.markdownSelectionActions.moveUp': 'Mover para cima',
  'settings.markdownSelectionActions.moveDown': 'Mover para baixo',
  'settings.markdownSelectionActions.remove': 'Remover ação',
  'settings.markdownSelectionActions.reset': 'Restaurar para o padrão',
  'settings.markdownSelectionActions.empty':
    'Nenhuma ação rápida configurada. A entrada de seleção continua disponível.',
  'codexDiagnostics.title': 'Codex CLI',
  'codexDiagnostics.description':
    'Verifique a conexão local sem enviar uma solicitação de modelo.',
  'codexDiagnostics.checking': 'Verificando versão e conta…',
  'codexDiagnostics.test': 'Testar conexão',
  'codexDiagnostics.missing':
    'Codex CLI não encontrado. Verifique o PATH ou QWEN_AGENT_CODEX_PATH.',
  'codexDiagnostics.outdated': (v) =>
    `Atualize o Codex CLI para pelo menos ${v?.minimum ?? ''}`,
  'codexDiagnostics.versionFailed':
    'Não foi possível executar codex --version. Verifique as permissões do executável.',
  'codexDiagnostics.failed':
    'Não foi possível se conectar ao servidor da aplicação Codex. Verifique a CLI e tente novamente.',
  'codexDiagnostics.signedIn': 'Conectado · Autenticado',
  'codexDiagnostics.signedOut':
    'Conectado · Não autenticado. Execute codex login em um terminal local.',
  'codexDiagnostics.unknown': 'Conectado · Status da conta desconhecido',
  'codexDiagnostics.unavailable':
    'Teste indisponível. Verifique as permissões do espaço de trabalho e tente novamente.',
  'managed.tasks.title': 'Tarefas da sessão',
  'managed.tasks.activeChildren': (v) => `Agentes filhos ativos: ${v?.count}`,
  'managed.tasks.awaitingApproval': 'Aguardando aprovação',
  'managed.tasks.approvalMode': 'Modo de aprovação',
  'managed.tasks.childApproval': 'Aprovação de Agente filho',
  'managed.tasks.viewChild': 'Ver sessão filho',
  'managed.tasks.childSession': 'Sessão filho',
  'managed.tasks.backToParent': 'Voltar para a sessão pai',
  'managed.tasks.recovery': 'Retomar cancelamento de tarefa',
  'managed.tasks.description': 'Status da tarefa e cancelamento desta sessão.',
  'managed.tasks.kind.child_agent': 'Agente Infantil',
  'managed.tasks.kind.workflow': 'Fluxo de Trabalho',
  'managed.tasks.kind.background_shell': 'Concha de Segundo Plano',
  'managed.tasks.kind.monitor': 'Monitor',
  'managed.tasks.kind.automation_run': 'Execução de Automação',
  'managed.tasks.kind.channel_delivery': 'Entrega de Canal',
  'managed.tasks.kind.other': 'Tarefa',
  'managed.tasks.close': 'Fechar tarefas',
  'managed.tasks.back': 'Voltar para as tarefas',
  'managed.tasks.previous': 'Página anterior',
  'managed.tasks.next': 'Próxima página',
  'managed.tasks.empty': 'Nenhuma tarefa encontrada.',
  'managed.tasks.emptyPage':
    'Nenhuma tarefa nesta página. Continue navegando pelas páginas de tarefas.',
  'managed.tasks.created': 'Criado',
  'managed.tasks.started': 'Iniciado',
  'managed.tasks.settled': 'Encerrado',
  'managed.tasks.elapsed': 'Decorrido',
  'managed.tasks.seconds': (v) => `${v?.seconds} segundos`,
  'managed.tasks.notStarted': 'Não iniciado',
  'managed.tasks.unsettled': 'Não concluído',
  'managed.tasks.events': 'Histórico de estados',
  'managed.tasks.noEvents': 'Ainda não há eventos retidos.',
  'managed.tasks.historyGap':
    'Alguns eventos anteriores expiraram. Exibindo o histórico disponível.',
  'managed.tasks.noArtifacts':
    'Esta tarefa ainda não forneceu Artifacts visualizáveis.',
  'managed.tasks.requestCancel': 'Solicitar cancelamento',
  'managed.tasks.confirmDescription':
    'Cancelar esta tarefa? A parada leva tempo; os resultados existentes são mantidos.',
  'managed.tasks.confirmCancel': 'Confirmar cancelamento',
  'managed.tasks.keepRunning': 'Continuar executando',
  'managed.tasks.continue': 'Continuar confirmando',
  'managed.tasks.cancel.submitting': 'Enviando solicitação de cancelamento…',
  'managed.tasks.cancel.stopping':
    'Parada solicitada. Aguardando o término da tarefa.',
  'managed.tasks.cancel.unconfirmed':
    'Resultado do cancelamento não confirmado.',
  'managed.tasks.cancel.failed': 'Solicitação de cancelamento falhou.',
  'managed.tasks.forbidden':
    'Você não tem permissão para esta operação de tarefa.',
  'managed.tasks.operationBusy':
    'Outra operação de sessão está em andamento. Tente novamente depois que ela terminar.',
  'managed.tasks.sessionInactive':
    'Esta sessão não aceita mais cancelamento de tarefas.',
  'managed.tasks.actionUnavailable':
    'Esta tarefa não aceita mais cancelamento. Seu estado mais recente será atualizado.',
  'managed.tasks.workspaceUnavailable':
    'O espaço de trabalho está indisponível.',
  'managed.tasks.notFound': 'A tarefa ou a sessão não é mais legível.',
  'managed.tasks.storage':
    'O armazenamento de recuperação do navegador está indisponível. Um novo cancelamento não pode iniciar com segurança.',
  'managed.tasks.readFailed':
    'Não foi possível confirmar as informações mais recentes da tarefa.',
  'managed.tasks.state.pending': 'Pendente',
  'managed.tasks.state.running': 'Em execução',
  'managed.tasks.state.waiting': 'Aguardando',
  'managed.tasks.state.completed': 'Concluído',
  'managed.tasks.state.failed': 'Falhou',
  'managed.tasks.state.cancelled': 'Cancelado',
  'managed.tasks.state.degraded': 'Em execução com garantias reduzidas',
  'managed.tasks.state.recovery_blocked': 'Exige confirmação de recuperação',
  'managed.tasks.state.paused': 'Parado',
  'managed.tasks.state.pausing': 'Parando',
  'managed.tasks.state.unknown': 'Estado desconhecido',
  'managed.tasks.runtime.unbound': 'Não vinculado',
  'managed.tasks.runtime.provisioning': 'Preparando',
  'managed.tasks.runtime.ready': 'Pronto',
  'managed.tasks.runtime.draining': 'Drenando',
  'managed.tasks.runtime.lost': 'Conexão perdida',
  'managed.sessionActions': 'Ações da sessão',
  'managed.historyFilter': 'Filtro de histórico de sessões',
  'managed.history.unarchived': 'Sessões',
  'managed.history.archived': 'Arquivadas',
  'managed.exportHtml': 'Exportar HTML',
  'managed.exportMarkdown': 'Exportar Markdown',
  'managed.exportHtmlDescription':
    'Leitura offline; scripts e imagens remotas estão bloqueados.',
  'managed.exportMarkdownDescription':
    'A fonte original pode conter HTML e links de imagens remotas. Use um visualizador que bloqueie scripts e requisições remotas.',
  'managed.exportFailed':
    'Não foi possível exportar esta conversa. Verifique o acesso e a conexão e tente novamente.',
  'managed.exporting': 'Preparando exportação…',
  'managed.exportNotReady':
    'O histórico da conversa ainda está sincronizando. Tente novamente em breve.',
  'managed.exportTooLarge':
    'Esta conversa excede o limite de exportação de 32 MiB.',
  'managed.result.downloadTooLarge': (v?: Record<string, string | number>) =>
    `Saídas maiores que ${v?.limit ?? ''} exigem um navegador ou host que suporte downloads em streaming.`,
  'managed.exportChanged':
    'O snapshot da exportação não está mais disponível. Inicie uma nova exportação.',
  'managed.sessionState.active': 'Ativo',
  'managed.sessionState.closing': 'Encerrando',
  'managed.sessionState.closed': 'Encerrado · somente leitura',
  'managed.sessionState.archived': 'Arquivado · somente leitura',
  'managed.sessionState.deleting': 'Excluindo',
  'managed.sessionState.deleted': 'Excluído',
  'managed.lifecycle.close': 'Encerrar sessão',
  'managed.lifecycle.close_archive': 'Encerrar e arquivar',
  'managed.lifecycle.archive': 'Arquivar',
  'managed.lifecycle.unarchive': 'Restaurar do arquivo',
  'managed.lifecycle.delete': 'Excluir sessão',
  'managed.lifecycle.submitting': 'Enviando operação',
  'managed.lifecycle.pending': 'Operação aceita',
  'managed.lifecycle.running': 'Processando',
  'managed.lifecycle.recovery_blocked': 'Aguardando recuperação',
  'managed.lifecycle.failed': 'Operação falhou',
  'managed.lifecycle.unconfirmed': 'Resultado não confirmado',
  'managed.lifecycle.retry': 'Reexecutar operação',
  'managed.lifecycle.confirm': 'Verificar operação',
  'managed.lifecycle.deleteDescription':
    'Excluir esta sessão permanentemente? Os arquivos do Espaço de Trabalho Compartilhado e outras sessões são mantidos.',
  'managed.lifecycle.closeDescription':
    'Esta sessão ficará somente para leitura. Você pode visualizar e exportar seu histórico, mas não pode continuar a conversa. Os arquivos do Espaço de Trabalho Compartilhado são mantidos.',
  'managed.lifecycle.archiveIncomplete':
    'A sessão foi fechada; a arquivamento não foi concluído.',
  'managed.lifecycle.openTask': 'Abrir tarefa',
  'managed.lifecycle.stopFirst':
    'Parar a tarefa em execução primeiro, e depois tentar novamente.',
  'managed.lifecycle.storageUnavailable':
    'O armazenamento do navegador está indisponível. A operação não pôde ser salva com segurança.',
  'managed.remoteWorkspaceAdd': 'Adicionar espaço de trabalho',
  'managed.remoteWorkspaceDescription':
    'Escolha uma máquina e uma pasta existente para adicionar à sua lista de espaços de trabalho.',
  'managed.remoteWorkspaceMachine': 'Máquina',
  'managed.remoteWorkspaceChooseMachine': 'Escolha uma máquina',
  'managed.remoteWorkspaceDirectory': 'Pasta nesta máquina',
  'managed.remoteWorkspaceName': 'Nome do espaço de trabalho',
  'managed.remoteWorkspaceCheck': 'Verificar pasta',
  'managed.remoteWorkspaceRegister': 'Registrar espaço de trabalho',
  'managed.remoteWorkspaceConfirm': 'Continuar confirmando o registro',
  'managed.remoteWorkspaceStartAnother': 'Iniciar outro registro',
  'managed.remoteWorkspaceClose': 'Fechar',
  'managed.remoteWorkspaceWorking': 'Confirmando o espaço de trabalho…',
  'managed.remoteWorkspacePermission':
    'Sua conta não tem permissão para usar esta máquina ou espaço de trabalho.',
  'managed.remoteWorkspaceInvalidDirectory':
    'O diretório está indisponível. Verifique a máquina e o diretório e tente novamente.',
  'managed.remoteWorkspaceFailed':
    'O registro falhou. Verifique a máquina e o diretório antes de tentar novamente.',
  'managed.remoteWorkspaceBlocked':
    'A máquina ainda não confirmou este registro. Ela conclui, ou libera o diretório, sozinha assim que responder; se ficar bloqueada, precisa de revisão do administrador. Você pode limpar esta minuta do navegador para registrar outro diretório.',
  'managed.remoteWorkspaceUnconfirmed':
    'A confirmação do registro não foi concluída. Continue confirmando o pedido salvo.',
  'managed.githubPrs.credential.title': 'Credenciais HTTPS do Git',
  'managed.githubPrs.credential.description':
    'O token HTTPS do GitHub deste espaço de trabalho também é usado para PRs do GitHub. Limpar removê-lo apenas o token do espaço de trabalho e deixa as credenciais de fallback intactas.',
  'managed.githubPrs.credential.checking': 'Verificando credenciais…',
  'managed.githubPrs.credential.sourceWorkspace':
    'Token GitHub do espaço de trabalho',
  'managed.githubPrs.credential.sourceChannel':
    'Fallback: token do Canal GitHub',
  'managed.githubPrs.credential.sourceLocalGh':
    'Fallback: login no gh CLI no host',
  'managed.githubPrs.credential.sourceNone': 'Nenhum token GitHub configurado',
  'managed.githubPrs.credential.loadFailed':
    'Falha ao carregar credenciais do GitHub',
  'managed.githubPrs.credential.saveFailed':
    'Falha ao salvar o token do GitHub',
  'managed.githubPrs.credential.clearFailed':
    'Falha ao limpar o token do GitHub',
  'managed.githubPrs.credential.retry': 'Tentar novamente',
  'managed.githubPrs.credential.clear': 'Limpar token',
  'managed.githubPrs.credential.hide': 'Ocultar',
  'managed.githubPrs.credential.update': 'Atualizar token',
  'managed.githubPrs.credential.configure': 'Configurar token',
  'managed.githubPrs.credential.tokenPlaceholder':
    'Token Pessoal do GitHub (ghp_... / github_pat_...)',
  'managed.githubPrs.credential.hostPlaceholder': 'Host opcional (github.com)',
  'managed.githubPrs.credential.tokenAria': 'Token do GitHub',
  'managed.githubPrs.credential.hostAria': 'Host do GitHub',
  'managed.githubPrs.credential.saving': 'Salvando…',
  'managed.githubPrs.credential.save': 'Salvar',
  'managed.artifactLibrary.title': 'Biblioteca de artefatos',
  'managed.artifactLibrary.description':
    'Artefatos produzidos nas sessões deste espaço de trabalho, mais recentes primeiro.',
  'managed.artifactLibrary.empty':
    'Nenhum artefato foi produzido neste espaço de trabalho ainda.',
  'managed.artifactLibrary.unavailable':
    'A biblioteca de artefatos não está disponível neste servidor.',
  'managed.artifactLibrary.workspaceGone':
    'Este espaço de trabalho não está mais disponível para sua conta.',
  'managed.artifactLibrary.loadFailed':
    'Não foi possível carregar a biblioteca de artefatos:',
  'managed.artifactLibrary.unavailableBadge': 'Indisponível',
  'managed.artifactLibrary.sessionFallback': 'Sessão',
  'managed.artifactLibrary.refresh': 'Atualizar',
  'managed.artifactLibrary.close': 'Fechar',
  'workspaceArtifactLibrary.title': 'Artefatos',
  'workspaceArtifactLibrary.description':
    'Artefatos produzidos nas sessões deste espaço de trabalho, mais recentes primeiro.',
  'workspaceArtifactLibrary.filterPlaceholder': 'Filtre artefatos ou sessões…',
  'workspaceArtifactLibrary.scanning': 'Varrendo sessões…',
  'workspaceArtifactLibrary.enumerationComplete': 'Enumeração concluída',
  'workspaceArtifactLibrary.finishedWithErrors':
    'Varredura concluída com falhas por sessão',
  'workspaceArtifactLibrary.partialBanner':
    'Varredura terminou antes da conclusão; exibindo resultados parciais.',
  'workspaceArtifactLibrary.empty':
    'Nenhum artefato foi produzido neste espaço de trabalho ainda.',
  'workspaceArtifactLibrary.filterEmpty':
    'Nenhum artefato corresponde ao filtro atual.',
  'workspaceArtifactLibrary.persistenceUnavailable':
    'A persistência de artefatos está desativada neste daemon.',
  'workspaceArtifactLibrary.runtimeUnavailable':
    'O tempo de execução do espaço de trabalho está indisponível.',
  'workspaceArtifactLibrary.loadFailed':
    'Não foi possível carregar a biblioteca de artefatos:',
  'workspaceArtifactLibrary.sessionErrorsTitle':
    'Falhas de varredura por sessão',
  'workspaceArtifactLibrary.sessionFallback': 'Sessão',
  'workspaceArtifactLibrary.archivedBadge': 'Arquivado',
  'workspaceArtifactLibrary.activeBadge': 'Ativo',
  'workspaceArtifactLibrary.openSession': 'Abrir sessão',
  'workspaceArtifactLibrary.jumpToPreview': 'Abrir sessão para visualizar',
  'workspaceArtifactLibrary.selectPrompt':
    'Selecione um item para visualizá-lo aqui.',
  'workspaceArtifactLibrary.loadMore': 'Ver mais',
  'workspaceArtifactLibrary.refresh': 'Atualizar',
  'workspaceArtifactLibrary.retry': 'Reenviar',
  'contextCompressionUx.compressing': 'Comprimindo contexto…',
  'contextCompressionUx.elapsedSeconds': (v) => `${v?.seconds ?? 0} segundos`,
  'contextCompressionUx.cancel': 'Cancelar compressão',
  'contextCompressionUx.cancelling': 'Cancelando…',
  'contextCompressionUx.retry': 'Reenviar',
  'contextCompressionUx.completedComparison': (v) =>
    `Comprimido: ${v?.from ?? ''} → ${v?.to ?? ''} (liberados ${v?.tokens ?? ''} tokens)`,
  'contextCompressionUx.completedTokens': (v) =>
    `Comprimido: ${v?.from ?? ''} → ${v?.to ?? ''} tokens`,
  'contextCompressionUx.failedWithMessage': (v) =>
    `Falha na compressão: ${v?.message ?? ''}`,
  'contextCompressionUx.disabled.disconnected':
    'Sessão desconectada. Reconecte para comprimir o contexto.',
  'contextCompressionUx.disabled.loading':
    'Transcrição da sessão está sendo carregada. Aguarde antes de comprimir o contexto.',
  'contextCompressionUx.disabled.catching_up':
    'Sessão está se atualizando. Aguarde antes de comprimir o contexto.',
  'contextCompressionUx.disabled.busy':
    'Uma vez está em execução. Aguarde o término antes de comprimir o contexto.',
  'contextCompressionUx.disabled.write_blocked':
    'Uma alteração pendente bloqueia gravações. Resolva-a antes de comprimir o contexto.',
  'contextCompressionUx.disabled.commands_loading':
    'Carregando comandos disponíveis. Aguarde antes de comprimir o contexto.',
  'contextCompressionUx.disabled.goal_loading':
    'Carregando o estado Goal. Aguarde antes de comprimir o contexto.',
  'contextCompressionUx.disabled.goal_blocked':
    'Uma meta está ativa. Pause ou conclua antes de comprimir o contexto.',
  'contextCompressionUx.disabled.unsupported':
    'Este backend não suporta a compressão de contexto.',
  'managed.deliverables.groupDeliverables': (v) =>
    `Entregáveis (${v?.count ?? 0})`,
  'managed.deliverables.groupReferences': (v) =>
    `Referências (${v?.count ?? 0})`,
  'managed.deliverables.truncatedNotice': (v) =>
    `Exibindo os primeiros ${v?.count ?? 0} itens; itens mais antigos são omitidos.`,
  'managed.deliverables.previewTooLarge':
    'O conteúdo do arquivo excede o limite de tamanho da prévia inline.',
  'managed.deliverables.noticeOversized':
    'O conteúdo do arquivo excede o limite de tamanho do download inline; apenas metadados.',
  'managed.deliverables.noticeUnavailable':
    'O conteúdo do item está indisponível no momento; apenas metadados.',
  'managed.deliverables.noticeManaged':
    'Artefato lógico gerenciado (apenas metadados, sem payload binário baixável).',
  'managed.deliverables.field.id': 'ID',
  'managed.deliverables.field.path': 'Caminho',
  'managed.deliverables.field.managedId': 'ID Gerenciado',
  'managed.deliverables.turnHistory': 'Histórico de Turnos',
  'managed.mcp.manage': 'Gerenciar MCP',
  'managed.mcp.selectSession':
    'Selecione uma Sessão Gerenciada para gerenciar seus servidores MCP.',
  'managed.mcp.workspaceUnavailable':
    'O espaço de trabalho da Sessão selecionada está indisponível.',
  'managed.mcp.unsupported':
    'A gestão do MCP não está disponível para esta Sessão.',
  'managed.mcp.sessionRevision': (v) =>
    `Sessão ${v?.sessionId} · revisão de configurações ${v?.revision}`,
  'managed.mcp.sessionSettings':
    'As alterações se aplicam a esta Sessão. A definição original do Agente permanece fixa.',
  'managed.mcp.publishedOnly':
    'Escolha uma definição publicada exata para este Runtime e Espaço de Trabalho.',
  'managed.mcp.definition': 'Definição publicada',
  'managed.mcp.noPublished':
    'Não há definições publicadas disponíveis para esta seleção.',
  'managed.mcp.apply': 'Aplicar',
  'managed.mcp.action.add': 'Adicionar servidor',
  'managed.mcp.action.edit': 'Alterar definição',
  'managed.mcp.action.remove': 'Remover',
  'managed.mcp.action.enable': 'Ativar',
  'managed.mcp.action.disable': 'Desativar',
  'managed.mcp.action.reload': 'Recarregar',
  'managed.mcp.action.restart': 'Reiniciar',
  'managed.mcp.state.enabled': 'Configurado',
  'managed.mcp.state.disabled': 'Desativado',
  'managed.mcp.state.removed': 'Removido',
  'managed.mcp.drained': 'Esgotado',
  'managed.mcp.operation.pending': 'Pendente',
  'managed.mcp.operation.settled': 'Concluído',
  'managed.mcp.operation.failed': 'Falhou',
  'managed.mcp.operation.recovery_required': 'Recuperação necessária',
  'managed.mcp.unconfirmed':
    'O comando original ainda precisa de confirmação. Verifique-o antes de iniciar outra alteração.',
  'managed.mcp.checkOperation': 'Verificar comando original',
  'managed.mcp.retryCommand': 'Reexecutar o comando original',
  'managed.mcp.metadataOnly':
    'Os metadados do catálogo são um snapshot salvo. Corpos de recursos e expansão de prompts não estão disponíveis aqui.',
  'managed.mcp.noCatalog': 'Nenhum catálogo foi publicado para este servidor.',
  'managed.mcp.empty': 'Nenhum servidor MCP está configurado para esta Sessão.',
  'managed.install.skillsTitle': 'Habilidades gerenciadas',
  'managed.extensions.title': 'Extensões gerenciadas',
  'managed.extensions.description':
    'Publique um pacote corrigido, selecione versões e aplique a uma sessão ociosa.',
  'managed.extensions.selectSession':
    'Selecione um espaço de trabalho e uma sessão para gerenciar extensões.',
  'managed.extensions.unsupported':
    'As extensões não estão disponíveis para esta plataforma.',
  'managed.extensions.source':
    'Origem Git, npm, diretório ou arquivo de arquivamento',
  'managed.extensions.ref': 'Revisão da origem (opcional)',
  'managed.extensions.target': 'Plataforma de destino',
  'managed.extensions.publish': 'Publicar pacote',
  'managed.extensions.new': 'Nova extensão',
  'managed.extensions.update': 'Atualizar extensão selecionada',
  'managed.extensions.apply': 'Aplicar seleção',
  'managed.extensions.retry': 'Reenviar solicitação original',
  'managed.extensions.continue': 'Continuar operação original',
  'managed.extensions.recover': 'Restaurar versão anterior',
  'managed.extensions.settings': 'Configurações',
  'managed.extensions.settingsDescription':
    'Insira o conjunto completo de configurações do ambiente. Os valores salvos nunca são exibidos.',
  'managed.extensions.addSetting': 'Adicionar configuração',
  'managed.extensions.key': 'Variável de ambiente',
  'managed.extensions.value': 'Valor',
  'managed.extensions.saveSettings': 'Salvar revisão de configurações',
  'managed.extensions.useSettings': 'Usar revisão de configurações salva',
  'managed.extensions.settingsRevision': 'Revisão de configurações (opcional)',
  'managed.extensions.installed': 'Instalado',
  'managed.extensions.pending': 'Aguardando aplicação',
  'managed.extensions.active': 'Ativo',
  'managed.extensions.preparing': 'Preparando',
  'managed.extensions.prepared': 'Pronto para aplicar',
  'managed.extensions.committed': 'Aplicando',
  'managed.extensions.recovery_required': 'Recuperação bloqueada',
  'managed.extensions.failed': 'Falhou',
  'managed.extensions.empty':
    'Nenhum pacote publicado neste espaço de trabalho.',
  'managed.extensions.failedRequest':
    'A solicitação não pôde ser confirmada. Atualize o status ou tente a solicitação original novamente.',
  'managed.extensions.localPublisher':
    'É necessário um daemon conectado para preparar uma fonte original.',
  'managed.install.title': 'Instale uma Skill ou uma conexão MCP',
  'managed.install.description':
    'Salve uma versão neste espaço de trabalho e aplique-a apenas à sessão ociosa selecionada.',
  'managed.install.kind': 'Fonte de instalação',
  'managed.install.kind.skill': 'Arquivo de habilidades',
  'managed.install.kind.extension': 'Arquivo de extensões',
  'managed.install.kind.mcp': 'Configuração do MCP',
  'managed.install.name': 'Nome (opcional para arquivos)',
  'managed.install.serverName': 'Nome do servidor MCP',
  'managed.install.archive': 'Arquivo ZIP ou tar.gz',
  'managed.install.transport': 'Transporte',
  'managed.install.command': 'Comando executável',
  'managed.install.arguments': 'Argumentos (array de string JSON)',
  'managed.install.environment': 'Ambiente (objeto JSON)',
  'managed.install.url': 'URL do servidor MCP',
  'managed.install.headers': 'Cabeçalhos (objeto JSON)',
  'managed.install.secretHelp':
    'Declare os nomes das configurações secretas abaixo. Use ${NAME} em argumentos, ambiente, URL ou cabeçalhos; insira o valor apenas no campo de senha.',
  'managed.install.secretKeys':
    'Nomes das configurações secretas, separados por vírgulas',
  'managed.install.workspaceCredentials':
    'As credenciais do serviço do espaço de trabalho podem ser usadas por execuções autorizadas neste espaço de trabalho. Os valores salvos nunca são exibidos.',
  'managed.install.keepSettings':
    'Mantenha a revisão das configurações salvas atualmente selecionada',
  'managed.install.updateTarget': 'Novo pacote ou alvo de atualização',
  'managed.install.install': 'Instalar na sessão atual',
  'managed.install.complete': 'Instalado na sessão selecionada.',
  'managed.install.savedNotApplied':
    'A instalação não foi confirmada. Pode haver um pacote salvo disponível; verifique ou tente novamente o pedido original antes de iniciar outra instalação.',
  'managed.install.recoverBeforeEdit':
    'Uma instalação anterior exige recuperação. Cancelar a edição para retornar à instalação original antes de alterar esta conexão.',
  'managed.install.required.source':
    'Selecione ou crie novamente a entrada original para continuar. Seu digest deve corresponder ao pedido salvo.',
  'managed.install.required.settings':
    'Informe o conjunto completo de valores de credenciais para continuar. Os valores não são mantidos após uma recarga.',
  'managed.install.stage.publish': 'Salvando versão do pacote…',
  'managed.install.stage.settings': 'Pacote salvo; preparando configurações…',
  'managed.install.stage.apply':
    'Pacote salvo; aplicando à sessão selecionada…',
  'managed.install.reviewAgain': 'Revisar seleção atual',
  'managed.install.inspect': 'Inspecionar pacote',
  'managed.install.packageSource': 'Pacote versionado',
  'managed.install.staticSource': 'Instantâneo estático da sessão',
  'managed.install.staticHelp':
    'Os instantâneos estáticos de habilidades permanecem fixos. Instale uma habilidade Skill com qualificação separada ou crie uma nova sessão para alterar o instantâneo base.',
  'managed.install.ownedMcp':
    'Esta conexão pertence a um pacote. Edite a configuração do pacote em vez da definição de servidor independente.',
  'managed.install.editMcp': 'Editar configuração da conexão',
  'managed.install.files': 'Arquivos do pacote',
  'managed.install.truncated': 'A lista de arquivos foi truncada.',
  'managed.install.workflowsNotRun':
    'Este pacote contém fluxos de trabalho. O Agente Gerenciado não os executa. Seus outros componentes não são afetados.',
  'managed.install.review': 'Revisar pacote',
  'managed.install.reviewed':
    'Seleção atual carregada. Confirme a instalação original novamente para aplicar o pacote salvo.',
  'managed.install.invalidInput':
    'A fonte não pôde ser preparada. Verifique o arquivo de arquivamento, os campos de configuração e as configurações declaradas.',
  'managed.install.redacted':
    'Os valores literais de ambiente/cabeçalho salvos foram ocultados. Insira-os novamente ou substitua-os por marcadores de segredo declarados antes de revisar.',
  'managed.install.createMcp': 'Criar conexão MCP',
  'managed.install.packageEditUnavailable':
    'Este pacote não pôde ser aberto como uma única conexão. Gerencie extensões compostas a partir da página de Extensões.',
  'managed.install.replacePackage':
    'Esta atualização aplica-se a todo o pacote selecionado nesta sessão. As demais sessões mantêm suas versões selecionadas.',
  'managed.runtimeSkills.title': 'Importar do espaço de trabalho atual',
  'managed.runtimeSkills.description':
    'Varra as Skills do projeto no Runtime selecionado, revise um snapshot imutável e instale-o explicitamente nesta sessão.',
  'managed.runtimeSkills.scan': 'Varrer o Runtime atual',
  'managed.runtimeSkills.empty':
    'Nenhuma Skill do projeto foi encontrada no Runtime atual.',
  'managed.runtimeSkills.shadowed': 'Fonte de prioridade inferior',
  'managed.runtimeSkills.incompatible':
    'Esta habilidade usa metadados não suportados.',
  'managed.runtimeSkills.failed':
    'A fonte do Runtime não pôde ser confirmada. Verifique a operação original; fontes alteradas ou donos do Runtime exigem uma nova varredura e captura explícitas.',
  'managed.install.discardDraft': 'Descartar rascunho; manter versões salvas.',
  'managed.install.discarded':
    'O rascunho foi descartado. Quaisquer revisões salvas de pacote ou de configurações permanecem disponíveis neste espaço de trabalho.',
  'trajectory.executions.title': 'Execuções recentes',
  'trajectory.executions.outside': (v) =>
    `${v?.count ?? 0} execuções fora das linhas históricas`,
  'trajectory.executions.omitted': (v) =>
    `${v?.count ?? 0} registros de entrada omitidos pelo limite de exibição`,
  'trajectory.executions.clock': 'Horário',
  'trajectory.executions.elapsed': (v) =>
    `Há ${v?.duration ?? ''} segundos decorridos`,
  'trajectory.executions.uncertain': 'Tempo decorrido indisponível',
  'trajectory.executions.metadata':
    'Contém apenas metadados do ciclo de vida; argumentos e saída não são fornecidos.',
  'trajectory.executions.locate': 'Localizar registro histórico',
  'trajectory.executions.unlinked':
    'O conteúdo histórico não está vinculado nesta janela; atualize o histórico se necessário.',
  'trajectory.executions.outcome': 'Resultado final',
  'trajectory.executions.executionStatus': 'Status da execução',
  'trajectory.executions.status.running': 'Em execução',
  'trajectory.executions.status.unknown': 'Desconhecido',
  'trajectory.executions.status.conflict': 'Conflito de registro',
  'trajectory.executions.status.success': 'Concluído',
  'trajectory.executions.status.error': 'Falhou',
  'trajectory.executions.status.cancelled': 'Cancelado',
  'trajectory.executions.status.interrupted': 'Interrompido',
  'trajectory.executions.status.not_started': 'Não executado',
  'trajectory.filter.search': 'Registros carregados na busca…',
  'trajectory.filter.type': 'Tipo de registro',
  'trajectory.filter.type.all': 'Todos os tipos',
  'trajectory.filter.type.request': 'Solicitações',
  'trajectory.filter.type.tool': 'Ferramentas',
  'trajectory.filter.type.user': 'Entrada do usuário',
  'trajectory.filter.type.message': 'Mensagens',
  'trajectory.filter.type.other': 'Outros',
  'trajectory.filter.status': 'Status de execução',
  'trajectory.filter.status.all': 'Todos os status',
  'trajectory.filter.status.success': 'Sucesso',
  'trajectory.filter.status.error': 'Falhou',
  'trajectory.filter.status.cancelled': 'Cancelado',
  'trajectory.filter.status.running': 'Em andamento',
  'trajectory.filter.status.unknown': 'Desconhecido',
  'trajectory.filter.count': (v) =>
    `${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'corresponder' : 'correspondem'}`,
  'trajectory.filter.position': (v) =>
    `${v?.position ?? 0} de ${v?.count ?? 0}`,
  'trajectory.filter.button': 'Filtrar',
  'trajectory.filter.active': (v) => `${v?.count ?? 0} ativo`,
  'trajectory.filter.clearSearch': 'Limpar busca',
  'trajectory.filter.previous': 'Anterior',
  'trajectory.filter.next': 'Próximo',
  'trajectory.filter.clear': 'Limpar filtros',
  'trajectory.filter.empty':
    'Nenhuma correspondência no escopo atual da busca.',
  'trajectory.filter.truncated': (v) =>
    `Alguns textos registrados estão excluídos da busca (${v?.count ?? 0} ${recordNounPt(v?.count)}).`,
  'trajectory.filter.hidden':
    'Este registro não corresponde aos filtros atuais.',
  'trajectory.empty': 'Ainda não há registros nesta sessão.',
  'trajectory.noTiming':
    'Não há durações de requisição ou ferramentas registradas para estes registros.',
  'trajectory.loadingPages': (v) =>
    `Carregando registros… (${v?.pages ?? 0} ${Number(v?.pages) === 1 ? 'página' : 'páginas'} até agora)`,
  'trajectory.olderFailed': (v) =>
    `Registros anteriores não puderam ser lidos: ${v?.message ?? ''}`,
  'trajectory.olderPartial':
    'Registros anteriores puderam ser lidos apenas em parte, então foram omitidos.',
  'trajectory.loadFailed': (v) =>
    `Não foi possível ler a transcrição: ${v?.message ?? ''}`,
  'trajectory.partial':
    'Parte desta transcrição não pôde ser lida, então alguns registros estão faltando.',
  'trajectory.trend.time': 'Duração',
  'trajectory.trend.tokens': 'Tokens',
  'trajectory.trend.context': 'Contexto',
  'trajectory.trend.tokensSource':
    'Principais solicitações carregadas · uso: tokens de entrada + saída',
  'trajectory.trend.contextSource':
    'Carregadas as principais solicitações · tokens de entrada, não ocupação · ↓ compressão (~ estimativa)',
  'trajectory.trend.missing': 'Não registrado',
  'trajectory.trend.compression': 'Compressão',
  'trajectory.trend.insights': 'Insights',
  'trajectory.trend.scope':
    'Carregada a sessão principal · correspondências de regra apenas',
  'trajectory.trend.first': 'Primeiro token ≥ 5 s',
  'trajectory.trend.growth': 'Tokens de entrada ≥ 2× (+1000 ou mais)',
  'trajectory.trend.read': 'Mesmo caminho de leitura',
  'trajectory.trend.failure': 'Mesmo comando falhou',
  'trajectory.summary.scope': 'Janela carregada',
  'trajectory.summary.coverage':
    'Somente intervalos temporizados. Sobreposições contam uma vez por categoria; não adicione categorias.',
  'trajectory.summary.usage': (v) =>
    `Principais solicitações que reportam tokens: ${v?.count}`,
  'trajectory.summary.partialUsage': (v) =>
    `Entrada reportada: ${v?.input} · saída: ${v?.output} · ambas: ${v?.complete}. Cada total soma apenas suas solicitações reportantes; o ranking de tokens usa as ${v?.complete} que reportam ambas.`,
  'trajectory.summary.io': 'Entrada / saída / entrada em cache',
  'trajectory.summary.longest': 'Chamadas mais longas',
  'trajectory.summary.mostTokens': 'Mais tokens · entrada + saída',
  'trajectory.filter.slow': 'Chamadas lentas',
  'trajectory.filter.noLimit': 'Sem limite',
  'trajectory.filter.firstToken': 'Primeiro token > 2 s',
  'trajectory.summary.elapsed': 'decorrido',
  'trajectory.summary.active': 'ativo',
  'trajectory.summary.model': 'modelo',
  'trajectory.summary.requests': (v) =>
    pluralPt(v?.count, 'solicitação', 'solicitações'),
  'trajectory.summary.tools': (v) =>
    pluralPt(v?.count, 'ferramenta', 'ferramentas'),
  'trajectory.turnSummaryCompact': (v) =>
    `${v?.requests ?? 0} solicitação · ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} · ${v?.duration ?? ''}`,
  'trajectory.turnSummaryNoRequestsCompact': (v) =>
    `— · ${pluralPt(v?.tools, 'ferramenta', 'ferramentas')} · ${v?.duration ?? ''}`,
  'trajectory.summary.tokens': 'tokens',
  'trajectory.summary.failed': (v) => `Falhas: ${v?.count ?? 0}`,
  'trajectory.summary.failedFilter': 'Mostrar apenas registros com falha',
  'trajectory.pill.live': 'Ao vivo',
  'trajectory.pill.connecting': 'Conectando…',
  'trajectory.pill.reconnecting': 'Reconectando…',
  'trajectory.pill.paused': 'Pausado',
  'trajectory.pill.returning': 'Atualizando…',
  'trajectory.pill.history': 'Janela anterior',
  'trajectory.pill.pause': 'Pausar sequência',
  'trajectory.pill.resume': 'Voltar para o mais recente',
  'trajectory.jumpLatest': 'Ir para o mais recente',
  'trajectory.jumpLatest.updated': 'Novas execuções chegaram',
  'trajectory.warnings': 'Alertas',
  'trajectory.about': 'Sobre esta visão',
  'trajectory.about.scope': (v) =>
    `Os totais abrangem os registros carregados: ${pluralPt(v?.pages, 'página', 'páginas')}, ${pluralPt(v?.turns, 'volta', 'voltas')}. Selecionar e ampliar não os altera.`,
  'trajectory.about.tokens':
    'Tokens: entrada → saída da sessão principal. A entrada em cache faz parte da entrada.',
  'trajectory.about.numbering':
    'Os números de solicitação contam a partir do início dos registros carregados.',
  'trajectory.boundary.earlier': 'Registros anteriores não foram carregados',
  'trajectory.boundary.loadEarlier': 'Carregar mais antigos',
  'trajectory.boundary.start': 'Início da sessão',
  'trajectory.boundary.newer': 'Registros mais recentes',
  'trajectory.window.outside':
    'Registros anteriores fora desta janela não são carregados.',
  'trajectory.window.return': 'Voltar para o mais recente',
  'trajectory.window.released':
    'Marcadores de navegação mais recentes foram liberados. Volte ao mais recente para ler os registros mais recentes.',
  'trajectory.window.changed':
    'A janela mudou. Selecione um registro para examiná-lo.',
  'trajectory.window.failed': 'A navegação falhou; a janela exibida é mantida.',
  'trajectory.window.expired':
    'Este snapshot do histórico não está disponível. Volte ao mais recente.',
  'trajectory.window.protocol':
    'Não foi possível continuar o histórico: o cursor da página não avançou. Retorne ao mais recente.',
  'trajectory.window.budget':
    'O cursor do histórico excede o orçamento de navegação. Retorne ao mais recente.',
  'trajectory.detail.back': 'Voltar para os registros',
  'trajectory.detail.previous': 'Registro anterior',
  'trajectory.detail.next': 'Próximo registro',
  'trajectory.link.open': 'Exibir no espaço de trabalho',
  'trajectory.link.chat': 'Exibir no chat',
  'trajectory.link.missing':
    'Nenhum correspondente único no histórico carregado da sessão atual.',
  'trajectory.detail.raw': 'JSON bruto',
  'trajectory.detail.path': 'Caminho',
  'trajectory.detail.pattern': 'Padrão de busca',
  'trajectory.detail.parallel': 'Ferramentas paralelas',
  'trajectory.detail.wall': 'Tempo de parede do grupo',
  'trajectory.detail.notRecorded': 'Não registrado',
  'trajectory.detail.generating': (v) => `${v?.duration ?? ''} gerando`,
  'trajectory.detail.tokens': 'Tokens',
  'trajectory.detail.steps': 'Passos',
  'trajectory.detail.tools': 'Ferramentas',
  'trajectory.detail.modelTime': 'Tempo do modelo',
  'trajectory.detail.wallTime': 'Tempo de parede',
  'trajectory.detail.dispatchWait': 'Espera de envio',
  'trajectory.detail.claimWait': 'Solicitação de harness',
  'trajectory.detail.harnessQueueWait': 'Fila de harness',
  'trajectory.detail.harnessExecution': 'Execução de harness',
  'trajectory.detail.dispatchAttempts': 'Tentativas de envio',
  'trajectory.detail.approvalWait': 'Espera de aprovação',
  'trajectory.detail.runtimeWait': 'Espera de execução',
  'trajectory.detail.brokerDispatch': 'Envio pelo broker',
  'trajectory.detail.toolExecution': 'Execução da ferramenta',
  'trajectory.detail.resultDelivery': 'Entrega do resultado',
  'trajectory.detail.openTrace': 'Abrir trilha',
  'trajectory.detail.environmentSetup': 'Configuração do ambiente',
  'trajectory.detail.phaseBreakdown': 'Quebra por fase',
  'trajectory.badge.env': 'ambiente',
  'trajectory.phase.environment': 'Configuração do ambiente',
  'trajectory.phase.failed': 'falhou',
  'trajectory.phase.status.ready': 'Pronto',
  'trajectory.phase.status.failed': 'Falhou',
  'trajectory.turnPhase.env': (v) => `ambiente ${v?.duration ?? ''}`,
  'trajectory.turnPhase.dispatch': (v) => `aguardar ${v?.duration ?? ''}`,
  'trajectory.toolPhase.overhead': (v) => `aguarde ${v?.duration ?? ''}`,
  'trajectory.legend.environment': 'Configuração do ambiente',
  'trajectory.inspector.turnId': 'ID da rodada',
  'trajectory.inspector.traceId': 'ID da trilha',
  'trajectory.detail.resize': 'Detalhes do redimensionamento',
  'trajectory.detail.tokenCounts': (v) =>
    `${v?.input ?? 0} enviado · ${v?.cached ?? 0} em cache · ${v?.output ?? 0} enviado`,
  'trajectory.detail.input': 'Entrada',
  'trajectory.detail.output': 'Saída',
  'trajectory.detail.text': 'Texto',
  'trajectory.detail.other': 'Outros argumentos e metadados',
  'trajectory.detail.identifiers': 'Identificadores',
  'trajectory.detail.lifecycle': 'Ciclo de vida',
  'trajectory.detail.copySection': (v) => `Copiar ${v?.section ?? ''}`,
  'sidebar.archiveFilterAndSort': 'Filtrar e ordenar conversas arquivadas',
  'sidebar.archiveType': 'Tipo',
  'sidebar.archiveTypeAll': 'Todas as conversas',
  'sidebar.archiveTypeLocal': 'Local',
  'sidebar.archiveTypeCloud': 'Nuvem',
  'sidebar.archivedSearchPlaceholder': 'Buscar conversões arquivadas',
  'sidebar.clearSearch': 'Limpar busca',
  'sidebar.sortArchived': 'Arquivadas',
  'sidebar.sortUpdated': 'Atualizadas',
  'sidebar.sortCreated': 'Criadas',
  'sidebar.sortAlphabetical': 'Alfabética',
  'sidebar.archivedAtLabel': (v) => `Arquivado ${v?.['time'] ?? ''}`.trim(),
  'sidebar.updatedAtLabel': (v) => `Atualizado ${v?.['time'] ?? ''}`.trim(),
  'sidebar.createdAtLabel': (v) => `Criado ${v?.['time'] ?? ''}`.trim(),
  'sidebar.lastQuestionAtLabel': (v) =>
    `Última pergunta ${v?.['time'] ?? ''}`.trim(),
  'sidebar.allWorkspaces': 'Todos os espaços de trabalho',
  'sidebar.archivedCount': (v) =>
    pluralPt(v?.['count'], 'conversa', 'conversas'),
  'sidebar.archivedCountMore': (v) => `${v?.['count'] ?? 0}+ conversas`,
  'sidebar.archivedLoadMore': 'Carregar mais',
  'sidebar.archivedFilteredEmpty': 'Nenhuma conversa arquivada correspondente.',
  'sidebar.archivedWorkspaceEmpty':
    'Nenhuma conversa arquivada neste espaço de trabalho.',
  'sidebar.clearFilters': 'Limpar filtros',
  'sidebar.showAllWorkspaces': 'Mostrar todos os espaços de trabalho',
  'sidebar.archivedPaginationHint':
    'A ordenação se aplica às conversas carregadas em cada espaço de trabalho. Carregar mais para incluir itens mais antigos.',
  'autofixPr.action.start': 'Acompanhar e corrigir',
  'autofixPr.action.startHint': (v) =>
    `Acompanhar o PR #${v?.['number'] ?? ''} em uma nova sessão para corrigir automaticamente falhas no CI, responder a comentários de revisão e resolver conflitos de merge`,
  'autofixPr.action.startInSessionHint': (v) =>
    `Acompanhe o PR #${v?.['number'] ?? ''} nesta sessão para corrigir automaticamente falhas do CI, responder a comentários de revisão e resolver conflitos de merge`,
  'autofixPr.menu.start': (v) =>
    `Acompanhe e corrija o PR #${v?.['number'] ?? ''} nesta sessão`,
  'sessionWatch.short.watching': 'Acompanhando',
  'sessionWatch.short.fixing': 'Corrigindo',
  'sessionWatch.short.retrying': 'Tentando novamente',
  'sessionWatch.short.overdue': 'Atrasado',
  'sessionWatch.short.pending': 'Aguardando',
  'sessionWatch.short.unknown': 'N/A',
  'sessionWatch.watching': 'Assistindo',
  'sessionWatch.fixing': 'Corrigindo',
  'sessionWatch.retrying': 'Tentativa vencida',
  'sessionWatch.needsHuman': (v) =>
    `Necessita de ${v?.['count'] ?? 0} intervenção humana`,
  'sessionWatch.overdue': 'Vencido',
  'sessionWatch.pending': 'Primeira verificação',
  'sessionWatch.unknown': 'Observar?',
  'sessionWatch.unavailable':
    'Atualização do monitoramento falhou; o status pode estar desatualizado',
  'sidebar.sessionPrStateDraft': 'Rascunho',
  'sidebar.sessionPrConflict': 'Conflito de fusão',
  'sidebar.sessionPrCiFailed': 'Verificações falhando',
  'sidebar.sessionPrCiFailedCount': (v) =>
    `Verificações falhando (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrCiFailedMore': (v) => `+${v?.['count'] ?? 0} mais`,
  'sidebar.sessionPrCiPending': 'Verificações pendentes',
  'sidebar.sessionPrRefresh': 'Atualizar',
  'sidebar.sessionPrRefreshing': 'Atualizando…',
  'sidebar.sessionPrRefreshFor': (v) => `Atualizar PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrRefreshingFor': (v) =>
    `Atualizando PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrRefreshFailed':
    'Falha ao atualizar. Exibindo a captura anterior.',
  'sidebar.sessionPrUpdateBranch': 'Atualizar ramo',
  'sidebar.sessionPrUpdatingBranch': 'Atualizando…',
  'sidebar.sessionPrUpdateBranchFor': (v) =>
    `Atualizar ramo para o PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrUpdateBranchConflictHint':
    'Resolva conflitos de merge localmente primeiro',
  'sidebar.sessionPrUpdateBranchSucceeded': 'Ramal atualizado.',
  'sidebar.sessionPrUpdateBranchFailed': 'Falha ao atualizar o ramal.',
  'sidebar.sessionPrUpdateBranchConfirmTitle': (v) =>
    `Atualizar ramal para o PR #${v?.['number'] ?? ''}?`,
  'sidebar.sessionPrUpdateBranchConfirmDesc':
    'Mesclar o ramal base no GitHub inicia uma nova execução do CI e pode rejeitar aprovações existentes, dependendo das regras do repositório.',
  'sidebar.sessionPrUpdateBranchConfirmAction': 'Atualizar ramal',
  'sidebar.sessionPrDismissReview': 'Rejeitar revisão…',
  'sidebar.sessionPrDismissReviewTitle': (v) =>
    `Rejeitar alterações solicitadas no PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrDismissReviewDesc':
    'Selecione as revisões bloqueantes para rejeitar e informe um motivo registrado no GitHub.',
  'sidebar.sessionPrDismissReviewLoading': 'Carregando revisões bloqueantes…',
  'sidebar.sessionPrDismissReviewLoadFailed':
    'Não foi possível carregar as revisões bloqueantes.',
  'sidebar.sessionPrDismissReviewRetry': 'Tentar novamente',
  'sidebar.sessionPrDismissReviewEmpty':
    'Não há mais revisões "alterações solicitadas" ativas neste PR.',
  'sidebar.sessionPrDismissReviewTerminal': 'Este PR não está mais aberto.',
  'sidebar.sessionPrDismissReviewTruncated':
    'Exibindo as 50 revisões opinativas mais recentes.',
  'sidebar.sessionPrDismissReviewStaleCommit': (v) =>
    `Comprometo desatualizado ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrDismissReviewCurrentCommit': (v) =>
    `Comprometo atual ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrDismissReviewActor': (v) =>
    `Agindo como @${v?.['login'] ?? ''} no GitHub`,
  'sidebar.sessionPrDismissReviewReasonLabel': 'Motivo do encerramento',
  'sidebar.sessionPrDismissReviewReasonPlaceholder':
    'Explique por que as alterações solicitadas estão sendo encerradas…',
  'sidebar.sessionPrDismissReviewPresetAddressed':
    'Endereçado no último compromisso',
  'sidebar.sessionPrDismissReviewPresetOutdated':
    'A revisão está desatualizada',
  'sidebar.sessionPrDismissReviewPresetNonBlocking':
    'Não bloqueia mais a mesclagem',
  'sidebar.sessionPrDismissReviewSubmit': (v) =>
    v?.['count'] === 1
      ? 'Rejeitar 1 avaliação'
      : `Rejeitar ${v?.['count'] ?? 0} avaliações`,
  'sidebar.sessionPrDismissReviewSubmitting': 'Rejeitando…',
  'sidebar.sessionPrDismissReviewSucceeded': (v) =>
    v?.['count'] === 1
      ? 'Rejeitado 1 avaliação.'
      : `Rejeitado ${v?.['count'] ?? 0} avaliações.`,
  'sidebar.sessionPrDismissReviewPartialFailed': (v) =>
    `Rejeitado ${v?.['dismissed'] ?? 0}; ${v?.['failed'] ?? 0} falhou.`,
  'sidebar.sessionPrDismissReviewFailed': 'Rejeição falhou.',
  'sidebar.sessionPrActionCancel': 'Cancelar',
  'sidebar.sessionPrMerge': 'Mesclar…',
  'sidebar.sessionPrMergeMenu': 'Mesclar / Mesclar automaticamente…',
  'sidebar.sessionPrMergeFor': (v) => `Mesclar PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrMergeTitle': (v) => `Mesclar PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrMergeDesc':
    'Escolha uma estratégia de mesclagem permitida pelo repositório para incorporar este pull request ou gerenciar o mesclamento automático do GitHub.',
  'sidebar.sessionPrMergeLoading':
    'Carregando o status de mesclagem do pull request…',
  'sidebar.sessionPrMergeLoadFailed':
    'Não foi possível carregar o status de mesclagem.',
  'sidebar.sessionPrMergeRetry': 'Tentar novamente',
  'sidebar.sessionPrMergeTerminal':
    'Este pull request já foi mesclado ou fechado.',
  'sidebar.sessionPrMergeMethodLabel': 'Estratégia de mesclagem',
  'sidebar.sessionPrMergeMethodSquash': 'Mesclar com squash',
  'sidebar.sessionPrMergeMethodMerge': 'Criar um commit de mesclagem',
  'sidebar.sessionPrMergeMethodRebase': 'Rebasar e mesclar',
  'sidebar.sessionPrMergeNoMethodsAllowed':
    'Nenhum método de mesclagem está habilitado para este repositório.',
  'sidebar.sessionPrMergeDraftHint':
    'Pull requests rascunho não podem ser mesclados ou usar mesclagem automática até que sejam marcados como prontos para revisão.',
  'sidebar.sessionPrMergeConflictHint':
    'Este pull request tem conflitos de mesclagem que devem ser resolvidos antes de mesclar.',
  'sidebar.sessionPrMergeBlockedHint':
    'As regras ou verificações de mesclagem ainda não foram atendidas. A mesclagem direta pode ser rejeitada pelo GitHub; considere habilitar a mesclagem automática em vez disso.',
  'sidebar.sessionPrMergeUnstableHint':
    'As regras de merge obrigatórias foram atendidas, mas algumas verificações não obrigatórias ainda estão em execução ou falharam. O merge automático não está disponível neste estado — faça o merge agora ou aguarde que essas verificações terminem.',
  'sidebar.sessionPrMergeUnstableQueueHint':
    'As regras de merge obrigatórias foram atendidas, mas algumas verificações não obrigatórias ainda estão em execução ou falharam. Ative o merge automático para adicionar este pull request à fila de merge do ramo base.',
  'sidebar.sessionPrMergeHeadLabel': (v) => `Cabeçalho ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrMergeCommitTitleLabel': 'Título do commit (opcional)',
  'sidebar.sessionPrMergeCommitTitlePlaceholder':
    'Deixe em branco para usar o padrão do GitHub',
  'sidebar.sessionPrMergeCommitMessageLabel': 'Descrição do commit (opcional)',
  'sidebar.sessionPrMergeCommitMessagePlaceholder':
    'Mensagem estendida do commit (opcional)…',
  'sidebar.sessionPrMergeCommitMessageTruncatedHint':
    'Pré-visualização truncada em 4.000 caracteres; deixe inalterada para usar a mensagem padrão completa do GitHub.',
  'sidebar.sessionPrMergeNow': 'Mesclar agora',
  'sidebar.sessionPrMerging': 'Fundindo…',
  'sidebar.sessionPrMergeSucceeded': 'Pull request fundido.',
  'sidebar.sessionPrMergeFailed': 'Falha ao fundir pull request.',
  'sidebar.sessionPrAutoMergeEnabledBadge': (v) =>
    v?.['method']
      ? `Fundimento automático ativado (${v?.['method']})`
      : 'Fundimento automático ativado',
  'sidebar.sessionPrAutoMergeEnable': 'Ativar fundimento automático',
  'sidebar.sessionPrAutoMergeEnabling': 'Ativando fundimento automático…',
  'sidebar.sessionPrAutoMergeEnabledSucceeded':
    'Fundimento automático ativado.',
  'sidebar.sessionPrAutoMergeEnableFailed':
    'Falha ao ativar a mesclagem automática.',
  'sidebar.sessionPrAutoMergeDisable': 'Desativar mesclagem automática',
  'sidebar.sessionPrAutoMergeDisabling': 'Desativando…',
  'sidebar.sessionPrAutoMergeDisabledSucceeded':
    'Mesclagem automática desativada.',
  'sidebar.sessionPrAutoMergeDisableFailed':
    'Falha ao desativar a mesclagem automática.',
  'sidebar.sessionPrAutoMergeUnavailableHint':
    'A mesclagem automática não está ativada nas configurações deste repositório.',
  'sidebar.sessionPrCiPendingCount': (v) =>
    `Verificações pendentes (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrUnresolvedThreads': (v) =>
    v?.['count'] === 1
      ? '1 tópico de revisão sem resolução'
      : `${v?.['count'] ?? 0} threads de revisão sem resolução`,
  'sidebar.sessionPrUnresolvedThreadsOverflow': (v) =>
    `${v?.['count'] ?? 0}+ threads de revisão sem resolução`,
  'sidebar.sessionPrReadyToMerge': 'Pronto para mesclar',
  'sidebar.sessionPrBehindBase': 'Ramo atrás da base',
  'sidebar.sessionPrMergeBlocked': 'Bloqueado pelas regras de mesclagem',
  'sidebar.sessionPrApproved': 'Aprovado',
  'sidebar.sessionPrApprovedCount': (v) => `Aprovado (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrMore': (v) => `+${v?.['count'] ?? 0} mais`,
  'sidebar.sessionPrChangesRequested': 'Alterações solicitadas',
  'sidebar.sessionPrChangesRequestedCount': (v) =>
    `Alterações solicitadas (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrReviewRequired': 'Revisão necessária',
  'sidebar.sessionPrNewComment': 'Novo comentário',
  'sidebar.sessionPrNewCommentAt': (v) =>
    `Novo comentário · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrNewCommentBy': (v) =>
    `Novo comentário por @${v?.['author'] ?? ''}`,
  'sidebar.sessionPrNewCommentByAt': (v) =>
    `Novo comentário por @${v?.['author'] ?? ''} · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrLatestComment': 'Comentário mais recente',
  'sidebar.sessionPrLatestCommentAt': (v) =>
    `Comentário mais recente · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrLatestCommentBy': (v) =>
    `Comentário mais recente por @${v?.['author'] ?? ''}`,
  'sidebar.sessionPrLatestCommentByAt': (v) =>
    `Comentário mais recente por @${v?.['author'] ?? ''} · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrVerificationRunning': 'Verificação em sandbox em execução',
  'sidebar.sessionPrVerificationPassed': 'Verificação em sandbox aprovada',
  'sidebar.sessionPrVerificationPassedWithFindings':
    'Verificação em sandbox aprovada com achados',
  'sidebar.sessionPrVerificationFailed': 'Verificação em sandbox falhou',
  'sidebar.sessionPrVerificationInconclusive':
    'Verificação em sandbox inconclusiva',
  'sidebar.sessionPrVerificationIncomplete':
    'Verificação em sandbox incompleta',
  'sidebar.sessionPrVerificationStaleHead': (v) =>
    `Commit anterior ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrVerificationReasonMergeReady': 'Pronto para mesclar',
  'sidebar.sessionPrVerificationReasonFindings': 'Achados relatados',
  'sidebar.sessionPrVerificationReasonBlocked': 'Bloqueado',
  'sidebar.sessionPrVerificationReasonFlaky': 'Testes instáveis',
  'sidebar.sessionPrVerificationReasonBuildFailed': 'Build falhou',
  'sidebar.sessionPrVerificationReasonCancelled': 'Cancelado',
  'sidebar.sessionPrVerificationReasonTimeout': 'Tempo esgotado',
  'sidebar.sessionPrVerificationReasonInfraError': 'Erro de infraestrutura',
  'sidebar.sessionPrVerificationReasonSkipped': 'Pulados',
  'sidebar.sessionPrVerificationReasonUnavailable': 'Resultados indisponíveis',
  'sidebar.sessionPrVerificationReasonInconclusive': 'Sem veredito estruturado',
  'sidebar.sessionPrVerificationAssertions': (v) =>
    `${v?.['passed'] ?? 0} aprovado · ${v?.['failed'] ?? 0} falhou · ${v?.['total'] ?? 0} total`,
  'sidebar.sessionPrCommentsUnavailable': 'Comentários indisponíveis',
  'sidebar.sessionPrCommentsSyncedAt': (v) =>
    `Comentários sincronizados ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrRemoteUpdate': 'Commits remotos atualizados',
  'sidebar.sessionPrRemoteUpdateSha': (v) =>
    `Cabeçalho remoto ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrUpdatedAt': (v) => `Sincronizado ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrOtherHeading': 'Outros PRs',
  'sidebar.sessionPrCompletedCount': (v) =>
    `PRs mesclados / fechados (${v?.['count'] ?? 0})`,
  'prDiscussion.inspect': 'Ver discussão',
  'prDiscussion.inspectAriaLabel': (v) =>
    `Ver discussão para o PR #${v?.number ?? ''}`,
  'prDiscussion.inspectHint': (v) =>
    `Ver relatório de verificação, revisões não resolvidas e comentários para o PR #${v?.number ?? ''}`,
  'prDiscussion.title': (v) => `Discussão do PR #${v?.number ?? ''}`,
  'prDiscussion.refresh': 'Atualizar',
  'prDiscussion.refreshing': 'Atualizando…',
  'prDiscussion.openOnGitHub': 'Abrir no GitHub',
  'prDiscussion.openOnGitHubItem': (v) => `Abrir no GitHub — ${v?.item ?? ''}`,
  'prDiscussion.retry': 'Tentar novamente',
  'prDiscussion.close': 'Fechar',
  'prDiscussion.loading': 'Carregando discussão da pull request…',
  'prDiscussion.loadFailed': 'Falha ao carregar a discussão da PR',
  'prDiscussion.unavailableTitle': 'Discussão PR indisponível',
  'prDiscussion.unavailableDescription':
    'Este espaço de trabalho não é um repositório Git ou não é possível consultar o GitHub a partir do host do daemon.',
  'prDiscussion.tabs.verification': 'Verificação',
  'prDiscussion.tabs.threads': 'Comentários não resolvidos',
  'prDiscussion.tabs.comments': 'Comentários recentes',
  'prDiscussion.state.open': 'Aberto',
  'prDiscussion.state.merged': 'Fundido',
  'prDiscussion.state.closed': 'Fechado',
  'prDiscussion.reviewDecision.approved': 'Aprovado',
  'prDiscussion.reviewDecision.changes_requested': 'Alterações solicitadas',
  'prDiscussion.reviewDecision.review_required': 'Revisão necessária',
  'prDiscussion.verification.empty':
    'Nenhum relatório de verificação em sandbox foi encontrado nos comentários recentes do PR.',
  'prDiscussion.verification.emptyWindowTruncated':
    'Nenhum relatório de verificação em sandbox foi encontrado nos 20 comentários do PR mais recentes; comentários mais antigos existem no GitHub.',
  'prDiscussion.verification.status.running': 'Verificação em execução',
  'prDiscussion.verification.status.passed': 'Verificação aprovada',
  'prDiscussion.verification.status.passed_with_findings':
    'Aprovada com achados',
  'prDiscussion.verification.status.failed': 'Verificação falhou',
  'prDiscussion.verification.status.inconclusive': 'Verificação inconclusiva',
  'prDiscussion.verification.status.incomplete': 'Verificação incompleta',
  'prDiscussion.verification.reason.merge_ready': 'Pronto para mesclar',
  'prDiscussion.verification.reason.findings': 'Achados detectados',
  'prDiscussion.verification.reason.blocked': 'Bloqueado',
  'prDiscussion.verification.reason.flaky': 'Gate de instabilidade falhou',
  'prDiscussion.verification.reason.build_failed': 'Build falhou',
  'prDiscussion.verification.reason.cancelled': 'Cancelado',
  'prDiscussion.verification.reason.timeout': 'Expirou',
  'prDiscussion.verification.reason.infra_error': 'Erro de infraestrutura',
  'prDiscussion.verification.reason.skipped': 'Pulado',
  'prDiscussion.verification.reason.unavailable': 'Indisponível',
  'prDiscussion.verification.reason.inconclusive': 'Inconclusivo',
  'prDiscussion.verification.headMatch': (v) =>
    `Corresponde ao HEAD atual (${v?.sha ?? ''})`,
  'prDiscussion.verification.headMismatch': (v) =>
    `O relatório é para ${v?.reportSha ?? 'compromisso mais antigo'}, o HEAD atual é ${v?.headSha ?? ''}`,
  'prDiscussion.verification.headUnrecorded':
    'O relatório não registrou um SHA de commit',
  'prDiscussion.verification.summaryHeading': 'Resumo',
  'prDiscussion.verification.findingsHeading': 'Achados',
  'prDiscussion.verification.truncated':
    'O trecho do relatório foi truncado para exibição. Abra no GitHub para ver o relatório completo.',
  'prDiscussion.threads.empty':
    'Não há threads de revisão sem resolução na janela mais recente.',
  'prDiscussion.threads.emptyWindowTruncated':
    'Não há threads de revisão sem resolução nos 50 threads mais recentes; existem threads mais antigas no GitHub.',
  'prDiscussion.threads.capped': (v) =>
    `Exibindo ${v?.shown ?? 0} de ${v?.total ?? 0} threads de revisão sem resolução. Abra no GitHub para ver todas.`,
  'prDiscussion.threads.windowTruncated': (v) =>
    `Exibindo todas as ${v?.shown ?? 0} threads não resolvidas nas 50 threads mais recentes; threads mais antigas existem no GitHub.`,
  'prDiscussion.threads.truncated': (v) =>
    `Exibindo ${v?.shown ?? 0} de ${v?.total ?? 0}+ threads não resolvidas. Abra no GitHub para ver todas.`,
  'prDiscussion.threads.severity.critical': 'Crítico',
  'prDiscussion.threads.severity.suggestion': 'Sugestão',
  'prDiscussion.threads.outdated': 'Desatualizado',
  'prDiscussion.threads.commentCount': (v) => `${v?.count ?? 1} comentários`,
  'prDiscussion.threads.latestReply': 'Última resposta',
  'prDiscussion.threads.commentTruncated':
    'Comentário truncado. Abra no GitHub para ver o texto completo.',
  'prDiscussion.comments.empty':
    'Nenhum comentário recente ou avaliação enviada.',
  'prDiscussion.comments.truncated':
    'Exibindo apenas os comentários mais recentes. Abra no GitHub para ver o histórico completo.',
  'prDiscussion.comments.kind.verify': 'Verificação',
  'prDiscussion.comments.kind.review': 'Revisão',
  'prDiscussion.comments.kind.comment': 'Comentário',
  'prDiscussion.comments.reviewState.APPROVED': 'Aprovado',
  'prDiscussion.comments.reviewState.CHANGES_REQUESTED':
    'Alterações solicitadas',
  'prDiscussion.comments.reviewState.COMMENTED': 'Comentado',
  'prDiscussion.comments.reviewState.DISMISSED': 'Rejeitado',
  'prDiscussion.comments.reviewState.PENDING': 'Pendente',
  'prDiscussion.comments.commentTruncated':
    'Comentário truncado. Abra no GitHub para ver o texto completo.',
  'prDiscussion.prefill.button': 'Inserir na sessão',
  'prDiscussion.prefill.buttonItem': (v) =>
    `Inserir na sessão — ${v?.item ?? ''}`,
  'prDiscussion.prefill.verificationIntro': (v) =>
    `Por favor, investigue e corrija as descobertas de verificação em ambiente isolado no PR #${v?.number ?? ''} (${v?.url ?? ''}):`,
  'prDiscussion.prefill.threadIntro': (v) =>
    `Por favor, resolva este comentário de revisão não respondido no PR #${v?.number ?? ''} (${v?.location ?? ''}):`,
  'prDiscussion.prefill.severity': (v) => `Gravidade: ${v?.value ?? ''}`,
  'prDiscussion.prefill.link': (v) => `Link: ${v?.url ?? ''}`,
  'prDiscussion.prefill.latestReply': (v) =>
    `Resposta mais recente (${v?.author ?? ''}):`,
  'prDiscussion.prefill.outdatedNote':
    'Observação: esta thread de revisão está marcada como desatualizada no GitHub.',
  'prDiscussion.prefill.truncatedNote':
    'Observação: este trecho foi truncado; verifique o GitHub para ver o contexto completo.',
  'prDiscussion.prefill.omittedMiddleNote': (v) =>
    `Observação: esta thread tem ${v?.count ?? 0} comentários; apenas o primeiro e o mais recente estão incluídos.`,
  'prDiscussion.prefill.omittedLaterNote': (v) =>
    `Observação: esta thread tem ${v?.count ?? 0} comentários posteriores; apenas o primeiro está incluído.`,
  'prDiscussion.prefill.staleHeadNote': (v) =>
    `Observação: o relatório foi gerado para ${v?.reportSha ?? ''}, enquanto o HEAD atual é ${v?.headSha ?? ''}.`,
  'prDiscussion.prefill.defaultAuthor': 'revisor',
  'sidebar.sessionStackPosition': (v) =>
    `Pilha ${v?.['position'] ?? 0}/${v?.['count'] ?? 0}`,
  'sidebar.sessionStackCurrent': 'atual',
  'sidebar.sessionStackMember': (v) =>
    `Sessão empilhada aberta: ${v?.['name'] ?? ''}`,
  'chatHeader.openStackUpstream': (v) =>
    `Sessão upstream aberta: ${v?.['name'] ?? ''}`,
  'chatHeader.chooseStackUpstream': 'Escolha uma sessão upstream',
  'sidebar.stackSync.retarget': 'Fusão a montante',
  'sidebar.stackSync.stale': 'Base divergente',
  'sidebar.stackSync.blocked': 'Bloqueado a montante',
  'sidebar.stackSync.action': 'Sincronizar com a montante',
  'sidebar.stackSync.target': (v) => `Sessão a jusante: ${v?.['name'] ?? ''}`,
  'sidebar.stackSync.summaryMerged': (v) =>
    `PR #${v?.['number'] ?? ''} fundido. O ramo a jusante precisa de uma nova base e um PR reorientado.`,
  'sidebar.stackSync.summaryStale': (v) =>
    `A ponta upstream ${v?.['sha'] ?? ''} difere da base de criação registrada; verifique a ancestralidade antes de rebaser.`,
  'sidebar.stackSync.summaryBlocked':
    'A montante está bloqueado. Resolva antes de sincronizar o a jusante.',
  'sidebar.stackSync.summaryDependencyBlocked':
    'A sessão upstream está bloqueada. Resolva antes de continuar.',
  'sidebar.stackSync.confirm': 'Enviar solicitação de sincronização',
  'sidebar.stackSync.cancel': 'Cancelar',
  'sidebar.stackSync.sending': 'Enviando…',
  'sidebar.stackSync.sent': 'Solicitação de sincronização enviada',
  'sidebar.stackSync.failed': (v) => `Falha ao enviar: ${v?.['error'] ?? ''}`,
  'sidebar.stackSync.refused': 'não aceito; tente novamente em breve',
  'sidebar.stackSync.close': 'Fechar',
  'bgStatus.sidebar.bgOnlyShort': 'GP',
  'bgStatus.sidebar.bgOnlyAria':
    'Principal em espera · Tarefas de segundo plano em execução',
  'bgStatus.sidebar.concurrentShort': '+BG',
  'bgStatus.sidebar.concurrentAria':
    'Tarefas de segundo plano também em execução',
  'bgStatus.details.lastChat': (v) => `Último chat · ${v?.time ?? ''}`,
  'bgStatus.details.mainChatIdle': 'Principal em espera',
  'bgStatus.composer.backgroundIdleTag': 'BG',
  'bgStatus.composer.backgroundIdleAria':
    'Principal em espera · tarefa de segundo plano em execução',
  'bgStatus.composer.stopAria': (v) => `Parar ${v?.label ?? ''}`,
  'bgStatus.composer.cancelConfirmAria': 'Cancelar confirmação de parada',
  'bgStatus.composer.stopping': 'Parando…',
  'bgStatus.composer.stopFailed': 'Não foi possível parar a tarefa.',
  'bgStatus.shellCard.fallback': (v) =>
    `Concha de segundo plano · ${v?.id ?? ''}`,
  'bgStatus.shellCard.openDetails': 'Abrir saída e controles',
  'bgStatus.shellCard.opening': 'Abrindo…',
  'bgStatus.shellCard.unavailable': 'Detalhes da concha ao vivo indisponíveis',
  'bgStatus.shellCard.idLabel': 'ID',
  'bgStatus.subagent.blocking': 'bloqueado',
  'bgStatus.subagent.blockingAria': 'Bloqueando a vez ativa',
  'bgStatus.subagent.locateInChat': 'Localizar no chat',
  'bgStatus.subagent.tokensBreakdown': (v) =>
    `${v?.total ?? ''} tokens (em ${v?.input ?? ''} · saída ${v?.output ?? ''}${v?.cached ? ` · cache ${v.cached}` : ''})`,
  'bgStatus.subagent.pausedFallback':
    'Este subagente está suspenso e não pode retomar automaticamente.',
  'bgStatus.subagent.abandoning': 'Abandonando…',
  'bgStatus.subagent.abandonFailed':
    'Não foi possível abandonar o agente suspenso.',
  'remoteAccess.dismissOrigin': 'Rejeitar',
  'remoteAccess.rejectedOriginsExternalHint':
    'Permitir uma origem entra em vigor imediatamente e é salvo nas configurações do usuário sem reiniciar ou desconectar sessões ativas.',
  'remoteAccess.externalOriginsHint':
    'As alterações entram em vigor imediatamente e são salvas nas configurações do usuário (serve.allowedOrigins) entre reinícios do daemon sem desconectar sessões ativas.',
  'remoteAccess.staticOrigins':
    'Permitidas por flags de inicialização ou política (somente leitura)',
  'remoteAccess.externalFallbackHint':
    'Para permitir outra página do Web Shell entre origens, faça login neste daemon ou passe --allow-origin <origem> ao iniciar o qwen serve.',
  'sidebar.loadMoreSessions': 'Carregar mais',
  'sidebar.loadingMoreSessions': 'Carregando mais…',
  'sidebar.loadMoreFailed':
    'Falha ao carregar mais sessões. Clique para tentar novamente.',
  'sidebar.foldWorking': 'Dobrar sessões de trabalho',
  'sidebar.workingSection': 'Ativo',
  'daemon.pauseRefresh': 'Pausar atualização',
  'daemon.resumeRefresh': 'Retomar atualização',
  'daemon.autoRefreshPaused': 'Atualização automática pausada',
  'daemon.copyDiagnostics': 'Copiar diagnósticos',
  'daemon.diagnosticsCopied': 'Copiado',
  'sidebar.daemonStatusSummary': (v) =>
    `Status do daemon — ${v?.['status'] ?? ''} (${pluralPt(v?.['count'], 'problema', 'problemas')})`,
  'sidebar.daemonStatusLevelOnly': (v) =>
    `Status do daemon — ${v?.['status'] ?? ''}`,
  'oauthSession.title': 'Sessões de login OAuth',
  'oauthSession.description':
    'Sessões de navegador assinadas emitidas por OAuth de terceiros.',
  'oauthSession.signedInAs': 'Conectado como',
  'oauthSession.viaBearer':
    'Esta aba está autenticada com um token de bearer. As sessões de navegador OAuth ativas estão listadas abaixo.',
  'oauthSession.currentDevice': 'Sessão atual',
  'oauthSession.signOut': 'Sair',
  'oauthSession.signOutOthers': 'Sair de outras sessões',
  'oauthSession.revoke': 'Revogar',
  'oauthSession.noSessions': 'Não há sessões OAuth no navegador ativas.',
  'oauthSession.actionFailed': 'Não foi possível atualizar as sessões OAuth.',
  'oauthSession.provider': 'Fornecedor',
  'oauthSession.signedInAt': 'Conectado',
  'oauthSession.lastSeenAt': 'Última atividade',
  'oauthSession.expiresAt': 'Vence',
  'oauthSession.alertsSummary': (v) =>
    v?.['count'] === 1
      ? '1 Alerta de segurança da OAuth'
      : `${v?.['count'] ?? 0} Alertas de segurança da OAuth`,
  'oauthSession.acknowledgeAlert': 'Confirmar',
  'oauthSession.acknowledging': 'Confirmando…',
  'oauthSession.ackFailed': 'Não foi possível confirmar o alerta.',
  'oauthSession.ackRequiresPrimary':
    'Use a conexão do daemon principal para confirmar alertas.',
  'daemon.connection.oauthSessionExpired':
    'Sua sessão de login expirou ou foi revogada. Faça login novamente para continuar.',
  'daemon.connection.relogin': 'Faça login novamente',
  'daemon.process.title': 'Propriedade do processo',
  'daemon.process.scope':
    'Visão geral dos espaços de trabalho. Os trabalhadores ACP podem ser compartilhados. Apenas raízes observadas são exibidas, não descendentes. — significa indisponível.',
  'daemon.process.empty': 'Nenhuma amostra de trabalhador recente.',
  'daemon.process.shell': 'Processos do shell observados',
  'daemon.process.agent': 'Agente',
  'daemon.process.main': 'Principal',
  'daemon.connection.change': 'Alterar conexão',
  'daemon.connection.hide': 'Ocultar',
  'daemon.audit.title': 'Diário de acesso',
  'daemon.audit.previousPage': 'Página anterior',
  'daemon.audit.nextPage': 'Próxima página',
  'daemon.audit.disabled':
    'O diário de acesso não está disponível; o registro em arquivo pode estar desativado.',
  'daemon.audit.alertsFailed':
    'Não foi possível verificar alertas do daemon local.',
  'daemon.audit.allRecords': 'todos os registros',
  'daemon.audit.snapshotAt': 'Snapshot em',
  'daemon.audit.sources': 'Por IP de origem',
  'daemon.audit.online': 'IPs remotos online',
  'daemon.audit.first': 'Primeiro pedido',
  'daemon.audit.last': 'Último pedido',
  'daemon.audit.requests': 'Pedidos',
  'daemon.audit.failedAuth': 'Falhas de autenticação',
  'daemon.audit.alerts': 'Alertas do daemon local',
  'daemon.audit.newRemote': 'Novo IP remoto',
  'daemon.audit.failures': '5 ou mais falhas de autenticação em 60 segundos',
  'daemon.audit.hint':
    'Últimos 500 pedidos desde o início, mais recentes primeiro. O IP de origem não identifica um usuário.',
  'daemon.audit.ip': 'Buscar IP de origem',
  'daemon.audit.remote': 'Somente remoto',
  'daemon.audit.rejected': 'Somente autenticação falha',
  'daemon.audit.dropped': 'Registros perdidos',
  'daemon.audit.forbidden':
    'Você não tem permissão para visualizar este log de acesso.',
  'daemon.audit.failed': 'Não foi possível carregar o log de acesso.',
  'daemon.config.title': 'Configurações e capacidades',
  'daemon.config.authRequired': 'Autenticação necessária',
  'daemon.config.tokenConfigured': 'Token configurado',
  'daemon.config.oauthEnabled': 'Login com OAuth',
  'daemon.config.authNone': 'Autenticação opcional',
  'daemon.config.featuresCount': (v) =>
    v?.['count'] === 1 ? '1 recurso' : `${v?.['count'] ?? 0} recursos`,
  'daemon.memory.title': 'Memória e pressão',
  'daemon.memory.pressure': 'Pressão da raiz',
  'daemon.memory.treePressure': 'Pressão da árvore de processos',
  'daemon.memory.treeBreakdown': (v) =>
    `Raiz ${v?.['root'] ?? ''} + filhos ${v?.['children'] ?? ''}`,
  'daemon.memory.treePartialCoverage': (v) =>
    `Limite inferior da amostra parcial (${v?.['sampled'] ?? 0}/${v?.['active'] ?? 0} amostrados)`,
  'daemon.memory.pressure.normal': 'Normal',
  'daemon.memory.pressure.soft': 'Suave',
  'daemon.memory.pressure.hard': 'Dura',
  'daemon.memory.pressure.critical': 'Crítico',
  'daemon.memory.source.rss': 'RSS',
  'daemon.memory.source.heap': 'Pilha V8',
  'daemon.memory.source.unknown': 'base desconhecida',
  'daemon.memory.mode.observe': 'observar',
  'daemon.memory.mode.off': 'desligado',
  'daemon.memory.mainProcess': 'Processo principal (RSS / pilha)',
  'daemon.memory.hostMemory': 'Memória do sistema',
  'daemon.memory.hostScope.cgroup': 'contêiner cgroup',
  'daemon.memory.hostScope.host': 'host',
  'daemon.memory.hostScope.daemon_tree': 'árvore do daemon',
  'daemon.memory.acpChildren': 'Filhos ACP RSS',
  'daemon.memory.childrenNone': 'Nenhum (0 ativos)',
  'daemon.memory.childrenNotSampled': (v) =>
    `Não amostrado (0/${v?.['active'] ?? 0} ativos)`,
  'daemon.memory.sampledCoverage': (v) =>
    `${v?.['sampled'] ?? 0}/${v?.['active'] ?? 0} amostrados`,
  'daemon.memory.childHeapPeak':
    'Pico da pilha da criança (geração antiga / live set)',
  'daemon.memory.heapReportedCoverage': (v) =>
    `${v?.['reported'] ?? 0}/${v?.['sampled'] ?? 0} relatado`,
  'daemon.memory.noMajorGc': 'ainda sem GC principal',
  'daemon.memory.childMajorGc':
    'GC principal de filho (contagem máxima / tempo máximo)',
  'daemon.memory.budgetSource.flag': 'configurado',
  'daemon.memory.budgetSource.derived': 'derivado',
  'daemon.memory.availableSource.constrained': 'limite do cgroup',
  'daemon.memory.availableSource.host': 'host',
  'daemon.memory.childHeapMode.off': 'desligado',
  'daemon.memory.childHeapMode.observe': 'observar',
  'daemon.memory.childHeapMode.admit': 'aceitar',
  'daemon.memory.childHeapMode.enforce': 'exigir',
  'daemon.memory.unclassifiedSpaces': (v) =>
    `Espaços de heap não classificados: ${v?.['spaces'] ?? ''}`,
  'daemon.memory.budget': 'Orçamento (efetivo / disponível)',
  'daemon.memory.childHeapPolicy': 'Política de heap da criança',
  'daemon.memory.maxConcurrentChildren': 'Máximo de crianças simultâneas',
  'daemon.memory.perChildCeiling': 'Teto de heap por criança',
  'daemon.memory.childRefusals': 'Recusa de criação de filhos',
  'daemon.memory.notModeled': 'não modelado',
  'daemon.memory.insufficientMemory':
    'Memória insuficiente para modelar a partição de heap do filho; novas criações de filhos ACP podem ser recusadas.',
  'daemon.transport.streamBreakdown': 'Quebra de fluxo',
  'daemon.transport.bySurface': 'Por superfície',
  'daemon.transport.byListener': 'Por ouvinte',
  'daemon.runtime.nativeScanner': 'Scanner nativo',
  'daemon.runtime.nativeScannerAvailable': 'Ativo nativo',
  'daemon.runtime.nativeScannerDisabled': 'desativado',
  'daemon.runtime.nativeScannerFallback': 'Fallback JS',
  'daemon.runtime.nativeScannerRetired': 'Fallback JS (descontinuado)',
  'daemon.runtime.nativeScannerNotShipped':
    'Scanner JS (não distribuído para esta plataforma)',
  'daemon.runtime.channelWorkerChannels': 'Canais conectados',
  'daemon.workspaces.titleCount': (v) =>
    `Espaços de trabalho (${v?.['count'] ?? 0})`,
  'daemon.workspaces.primary': 'Principal',
  'daemon.workspaces.trusted': 'Confiável',
  'daemon.workspaces.untrusted': 'Não confiável',
  'daemon.channelWorkers.titleCount': (v) =>
    `Trabalhadores de canal (${v?.['count'] ?? 0})`,
  'daemon.full.logsAndStartup.title': 'Registro e inicialização',
  'daemon.full.logs.title': 'Registro do daemon',
  'daemon.full.startup.title': 'Inicialização',
  'daemon.full.logs.health': 'Verificar saúde dos logs',
  'daemon.full.logs.degraded': 'Degradação',
  'daemon.full.logs.mode': 'Modo de log',
  'daemon.full.logs.path': 'Caminho do log',
  'daemon.full.logs.dropped': 'Derrubado (registros / bytes)',
  'daemon.full.logs.issues': 'Problemas de log',
  'daemon.full.startup.processToListen': 'Processo para ouvir',
  'daemon.full.startup.serveToListen': 'Iniciar serviço para ouvir',
  'daemon.full.startup.preheat': 'Pré-aquecimento ACP',
  'daemon.full.session.model': 'Modelo',
  'daemon.full.session.approval': 'Aprovação',
  'daemon.full.session.eventRing': 'Anel de eventos',
  'daemon.full.session.evicted': (v) => `${v?.['count'] ?? 0} removidos`,
  'daemon.full.session.journalCap': 'Limite do diário',
  'daemon.full.session.lastSeen': 'Visto pela última vez',
  'daemon.relative.justNow': 'agora mesmo',
  'daemon.relative.secondsAgo': (v) => `${v?.['value'] ?? 0}s atrás`,
  'daemon.relative.minutesAgo': (v) => `${v?.['value'] ?? 0}m atrás`,
  'daemon.relative.hoursAgo': (v) => `${v?.['value'] ?? 0}h atrás`,
  'daemon.relative.daysAgo': (v) => `${v?.['value'] ?? 0} dias atrás`,
  'daemon.issue.action.pendingPermissions': 'Revisar aprovações pendentes',
  'daemon.issue.action.sessions': 'Ver sessões',
  'daemon.issue.action.logs': 'Ver diagnósticos de log',
  'daemon.issue.action.workspace': 'Ver diagnóstico do espaço de trabalho',
  'daemon.issue.action.metricsConnections': 'Ver métricas de conexão',
  'daemon.issue.action.metricsLatency': 'Ver métricas de latência',
  'daemon.issue.action.memory': 'Ver status da memória',
  'daemon.issue.action.runtime': 'Ver status do runtime',
  'daemon.charts.groupLabel': 'Grupos de gráfico',
  'daemon.charts.group.all': 'Todos',
  'daemon.charts.group.latency': 'Latência & sobrecarga',
  'daemon.charts.group.resources': 'Recursos & memória',
  'daemon.charts.group.connections': 'Conexões & throughput',
  'daemon.update.label': 'Atualizações',
  'daemon.update.checking': 'Verificando atualizações…',
  'daemon.update.upToDate': (v) =>
    v?.['version'] ? `Atualizado (v${v['version']})` : 'Atualizado',
  'daemon.update.available': (v) =>
    v?.['version']
      ? `Atualização disponível para ${v['version']}`
      : 'Atualização disponível',
  'daemon.update.manual': (v) =>
    v?.['version']
      ? `Atualização manual necessária (${v['version']})`
      : 'Atualização manual necessária',
  'daemon.update.installing': (v) =>
    v?.['version']
      ? `Preparando atualização ${v['version']}…`
      : 'Preparando atualização…',
  'daemon.update.ready': (v) =>
    v?.['version']
      ? `${v['version']} pronto — reinicie pelo menu lateral`
      : 'Atualização pronta — reinicie pelo menu lateral',
  'daemon.update.restarting': 'Reiniciando para atualizar…',
  'daemon.update.unavailable': 'Atualização automática indisponível',
  'daemon.update.checkFailed': 'Verificação de atualização falhou',
  'daemon.update.check': 'Verificar agora',
  'daemon.update.prepare': 'Preparar atualização',
  'daemon.update.preparing': 'Preparando…',
  'daemon.runtime.channelQuarantinedCount': (v) =>
    `${v?.['count'] ?? 0} isolado`,
  'daemon.runtime.quarantineTitle': 'Canais ACP isolados',
  'daemon.runtime.quarantineDeadline': 'Prazo de esvaziamento',
  'daemon.runtime.quarantineExitUnverified': 'Saída não verificada',
  'daemon.runtime.quarantineEngine': 'Motor',
  'daemon.runtime.quarantineInternal': 'Tempo de execução interno',
  'daemon.runtime.admissionInFlight': 'Admissões em andamento',
  'daemon.runtime.backgroundTaskSessions':
    'Sessões de tarefas de segundo plano',
  'daemon.runtime.backgroundOnlyCount': (v) =>
    `${v?.['count'] ?? 0} apenas segundo plano`,
  'daemon.memory.committedChildren': 'Filhos ACP comprometidos',
  'daemon.limits.maxSessionsPerChild': 'Sessões máximas por criança',
  'daemon.transport.preAttach': 'Buffer de pré-ancoragem (usado / pico)',
  'daemon.transport.preAttachGuardFailures':
    'Falhas de guarda de pré-ancoragem',
  'daemon.full.acpMounts.title': 'Montagens ACP e particionamento',
  'daemon.full.acpMounts.connectionsTotal': 'Conexões ACP',
  'daemon.full.acpMounts.empty': 'Nenhuma montagem ACP relatada',
  'daemon.full.acpMounts.unnamed': 'Montagem sem nome',
  'daemon.full.acpMounts.children': 'Crianças ACP ativas',
  'daemon.full.acpMounts.connections': 'Conexões',
  'daemon.full.acpMounts.wsStreams': 'Fluxos do WS',
  'daemon.full.acpMounts.guardFailures': 'Falhas de proteção de pré-ancoragem',
  'daemon.full.acpMounts.backlog': 'Conexões em fila de buffer',
  'daemon.full.acpMounts.bufferedConnectionFrames':
    'Quadros de conexão em buffer',
  'daemon.full.acpMounts.bufferedSessionFrames': 'Quadros de sessão em buffer',
  'daemon.full.acpMounts.pendingDeliveryFrames': 'Quadros pendentes de entrega',
  'daemon.full.workspace.selectorLabel': 'Espaço de trabalho de diagnóstico',
  'daemon.full.workspace.target': 'Espaço de trabalho de destino',
  'daemon.full.workspace.switching':
    'Carregando diagnósticos do espaço de trabalho…',
  'daemon.full.workspace.notSupported':
    'Este daemon não suporta diagnósticos por espaço de trabalho. Volte ao espaço de trabalho principal para visualizar os diagnósticos dele.',
  'daemon.full.workspace.loadFailed':
    'Falha ao carregar diagnósticos do espaço de trabalho',
  'daemon.full.workspace.untrustedDisabled':
    'Espaços de trabalho não confiáveis não podem ser diagnosticados',
  'daemon.perf.title': 'Instantâneo de desempenho do runtime',
  'daemon.perf.eventLoop': 'Atraso no loop de eventos',
  'daemon.perf.promptQueueWait': 'Tempo de espera na fila de prompts',
  'daemon.perf.pipe': 'Vazão do duto ACP',
  'daemon.perf.mean': 'Média',
  'daemon.perf.max': 'Máximo',
  'daemon.perf.count': 'Contagem',
  'daemon.perf.last': 'Último',
  'daemon.perf.none': 'Sem amostras',
  'daemon.perf.pipeInbound': 'Entrante',
  'daemon.perf.pipeOutbound': 'Sairante',
  'daemon.perf.messagesCount': (v) =>
    Number(v?.['count']) === 1
      ? '1 mensagem'
      : `${v?.['count'] ?? 0} mensagens`,
  'daemon.perf.maxPayload': (v) => `máximo ${v?.['value'] ?? ''}`,
  'daemon.cleanup.title': 'Limpeza automática',
  'daemon.cleanup.enabled': 'Limpeza automática',
  'daemon.cleanup.enabledOn': 'Ativado',
  'daemon.cleanup.enabledOff': 'Desativado',
  'daemon.cleanup.state': 'Estado',
  'daemon.cleanup.stateRunning': 'Em execução',
  'daemon.cleanup.stateIdle': 'Inativo',
  'daemon.cleanup.interval': 'Intervalo',
  'daemon.cleanup.lastRun': 'Última execução',
  'daemon.cleanup.neverRun': 'Nunca',
  'daemon.cleanup.reason.scheduled': 'Agendado',
  'daemon.cleanup.reason.pressure': 'Pressão de disco',
  'daemon.cleanup.reason.manual': 'Manual',
  'daemon.cleanup.lastRunValue': (v) =>
    `${v?.['reason'] ?? ''} · ${v?.['finishedAt'] ?? ''}`,
  'daemon.cleanup.removed': 'Removido',
  'daemon.cleanup.reclaimed': 'Recuperado',
  'daemon.cleanup.errors': 'Erros',
  'daemon.cleanup.categories': 'Categorias a limpar',
  'daemon.cleanup.category.tool-results': 'Resultados da ferramenta',
  'daemon.cleanup.category.updates': 'Versões de atualização antigas',
  'daemon.cleanup.category.agent-worktrees': 'Trabalhos obsoletos de agentes',
  'daemon.cleanup.dryRun': 'Prévia da simulação',
  'daemon.cleanup.dryRunning': 'Simulando…',
  'daemon.cleanup.run': 'Executar limpeza',
  'daemon.cleanup.runBusy': 'Limpeza em andamento…',
  'daemon.cleanup.confirmTitle': 'Confirmar limpeza',
  'daemon.cleanup.confirmBody':
    'Isso exclui permanentemente os caches selecionados e as árvores de trabalho obsoletas. Revise a simulação antes de continuar.',
  'daemon.cleanup.confirmDryRun': (v) =>
    `Estimativa da última simulação: espaço recuperável ${v?.['bytes'] ?? ''}; itens: ${v?.['removed'] ?? 0}.`,
  'daemon.cleanup.confirmButton': 'Confirmar limpeza',
  'daemon.cleanup.cancel': 'Cancelar',
  'daemon.cleanup.previewTitle': 'Prévia da simulação',
  'daemon.cleanup.resultTitle': 'Resultado da limpeza',
  'daemon.cleanup.summary': (v) =>
    `${v?.['removed'] ?? 0} removido · ${v?.['bytes'] ?? ''} recuperado · ${v?.['errors'] ?? 0} erros`,
  'daemon.cleanup.skipped': (v) => `Pulados: ${v?.['reason'] ?? ''}`,
  'daemon.cleanup.errorPermission':
    'A limpeza exige a conexão principal do daemon e suas credenciais de tempo de execução.',
  'daemon.cleanup.errorInProgress':
    'Uma passada de limpeza já está em andamento. Aguarde terminar e tente novamente.',
  'daemon.cleanup.errorGeneric': (v) =>
    `Falha na limpeza: ${v?.['error'] ?? ''}`,
  'daemon.cleanup.selectAtLeastOne': 'Selecione pelo menos uma categoria.',
  'daemon.cleanup.scopeNote':
    'A limpeza automática abrange apenas worktrees efêmeras de agentes, não as pastas .qwen/worktrees das sessões.',
  'daemon.cleanup.worktreesShortcut': 'Limpar worktrees',
  'daemon.logsViewer.title': 'Logs recentes do daemon',
  'daemon.logsViewer.expand': 'Ver logs recentes',
  'daemon.logsViewer.collapse': 'Esconder logs',
  'daemon.logsViewer.levelGroupLabel': 'Filtrar logs por nível',
  'daemon.logsViewer.viewportLabel': 'Entradas do log do daemon com rolagem',
  'daemon.logsViewer.levelAll': 'Todos',
  'daemon.logsViewer.searchPlaceholder': 'Filtrar texto do log…',
  'daemon.logsViewer.searchAriaLabel': 'Filtrar logs do daemon',
  'daemon.logsViewer.clearSearch': 'Limpar filtro',
  'daemon.logsViewer.refresh': 'Atualizar',
  'daemon.logsViewer.refreshing': 'Carregando…',
  'daemon.logsViewer.copy': 'Copiar logs',
  'daemon.logsViewer.copied': 'Copiado',
  'daemon.logsViewer.retry': 'Tentar novamente',
  'daemon.logsViewer.loading': 'Carregando logs recentes…',
  'daemon.logsViewer.metaCount': (v) =>
    `Mostrando ${v?.['returned'] ?? 0} de ${v?.['matched'] ?? 0} correspondentes · ${v?.['size'] ?? ''}`,
  'daemon.logsViewer.truncatedBadge': 'Janela de cauda truncada',
  'daemon.logsViewer.redactedNote': 'Credenciais ocultadas',
  'daemon.logsViewer.empty': 'Nenhum registro de log registrado ainda.',
  'daemon.logsViewer.emptyFiltered':
    'Nenhum registro no log corresponde ao filtro atual.',
  'daemon.logsViewer.stderrOnly':
    'O registro em arquivo de log está desativado (modo apenas stderr). Verifique a saída stderr do processo daemon diretamente.',
  'daemon.logsViewer.unavailable':
    'O arquivo de log ativo do daemon está indisponível.',
  'daemon.logsViewer.unsupported':
    'A versão do daemon conectado não suporta visualização de log em tempo real. Atualize o daemon ou examine o arquivo de log local.',
  'daemon.logsViewer.permissionDenied':
    'Visualizar logs do daemon exige a conexão principal com o daemon e suas credenciais de execução.',
  'daemon.logsViewer.pathRejected':
    'A verificação de segurança do caminho do log do daemon falhou (link simbólico ou arquivo não regular).',
  'daemon.logsViewer.errorGeneric': (v) =>
    `Falha ao carregar os logs do daemon: ${v?.['error'] ?? ''}`,
  'settings.label.ui.fontSize': 'Tamanho da fonte',
  'settings.description.ui.fontSize':
    'Ajuste o tamanho do texto em mensagens, compositor, painel lateral e terminal sem ampliar toda a página.',
  'fontScale.groupLabel': 'Opções de tamanho de fonte',
  'fontScale.option.system': 'Sistema',
  'fontScale.option.system.detail': 'Seguir o navegador',
  'fontScale.option.standard': 'Padrão',
  'fontScale.option.large': 'Grande',
  'fontScale.option.xlarge': 'Extra grande',
  'fontScale.option.xxlarge': 'Maior',
  'fontScale.embeddedSystemHint':
    'A visualização incorporada não lê o tamanho da fonte da página hospedeira; o sistema permanece em 100%.',
  'fontScale.preview.label': 'Pré-visualização ao vivo',
  'fontScale.preview.heading': 'Títulos de conversa legíveis',
  'fontScale.preview.body':
    'Texto do corpo e espaçamento entre linhas se ajustam juntos para que respostas longas permaneçam claras e confortáveis de ler.',
  'fontScale.preview.meta': 'Atualizado agora · Legenda secundária',
  'fontScale.quick.label': 'Tamanho da fonte',
  'fontScale.quick.decrease': 'Diminuir tamanho da fonte',
  'fontScale.quick.increase': 'Aumentar tamanho da fonte',
  'fontScale.quick.current': (v) =>
    `Tamanho da fonte atual: ${v?.['label'] ?? ''} (${v?.['percent'] ?? '100%'})`,
  'fontScale.quick.cycle': (v) =>
    `Tamanho da fonte: ${v?.['label'] ?? ''} (${v?.['percent'] ?? '100%'}). Clique para alternar para ${v?.['next'] ?? ''}`,
  'settings.label.ui.chatNoiseMode': 'Chamadas de ferramenta no chat',
  'settings.description.ui.chatNoiseMode':
    'Filtre chamadas de ferramenta no histórico. Aprovações, perguntas e erros sempre são exibidos.',
  'settings.option.ui.chatNoiseMode.showAll': 'Mostrar todos',
  'settings.option.ui.chatNoiseMode.hideSuccessful': 'Ocultar bem-sucedidas',
  'settings.option.ui.chatNoiseMode.hideAll': 'Ocultar todas',
  'settings.option.ui.chatNoiseMode.zen': 'Zen',
  'hooks.manage': 'Gerenciar ganchos',
  'hooks.disableThis': 'Desativar este gancho',
  'workspaceHooks.title': 'Ganchos',
  'workspaceHooks.loading': 'Carregando ganchos…',
  'workspaceHooks.empty':
    'Nenhum gancho configurado para este espaço de trabalho.',
  'workspaceHooks.enabled': 'Ativado',
  'workspaceHooks.disabled': 'Desativado',
  'workspaceHooks.allDisabled': 'Desativar todos os ganchos',
  'workspaceHooks.showLegacyTimeoutWarnings':
    'Exibir avisos de timeout legados',
  'workspaceHooks.restartNote':
    'Reinicie o daemon para que as alterações nesta configuração entrem em vigor nas sessões existentes.',
  'workspaceHooks.systemLocked':
    'Gerenciado pelas configurações do sistema. Somente leitura.',
  'workspaceHooks.ambiguous':
    'Várias entradas compartilham esta chave. Edite o arquivo de configurações em vez disso.',
  'workspaceHooks.reason.bareMode': 'Modo simples',
  'workspaceHooks.reason.safeMode': 'Modo seguro',
  'workspaceHooks.reason.allHooksDisabled': 'Todos os hooks desativados',
  'workspaceHooks.reason.untrusted': 'Espaço de trabalho não confiável',
  'workspaceHooks.reason.pendingApproval': 'Aguardando aprovação',
  'workspaceHooks.reason.rejected': 'Negado',
  'workspaceHooks.reason.registryDisabled': 'Desativado no registro',
  'workspaceHooks.reason.settingsDisabled': 'Desativado nas configurações',
  'workspaceHooks.reason.autoMuted': 'Silenciado automaticamente após falhas',
  'workspaceHooks.reloadIncomplete':
    'As alterações foram salvas, mas nem todas as sessões ativas foram recarregadas.',
  'workspaceHooks.writesUnavailable':
    'Edições de hooks indisponíveis neste daemon (somente leitura).',
  'workspaceHooks.untrustedWriteNote':
    'O espaço de trabalho não é confiável; edições de hooks no escopo do projeto estão desativadas.',
  'workspaceHooks.masterScope': (v) => `Escopo: ${v?.scope ?? ''}`,
  'workspaceHooks.brokenBanner': (v) =>
    `Hooks com falha estática: ${v?.count ?? 0} (executável ou script ausente, ou caminho incompatível com a plataforma).`,
  'workspaceHooks.partialSave':
    'Algumas alterações de ganchos foram salvas, mas outro escopo falhou. Verifique a lista atualizada antes de tentar novamente.',
  'workspaceHooks.disableAllBroken': 'Desativar todos os ganchos quebrados',
  'workspaceHooks.bulkScopeNote':
    'Os ganchos de sessão não são entradas de configurações; a ação em massa não os altera.',
  'workspaceHooks.actionFailed':
    'Não foi possível salvar as alterações dos ganchos.',
  'workspaceHooks.filter.all': 'Todos',
  'workspaceHooks.filter.broken': 'Quebrados',
  'workspaceHooks.filter.disabled': 'Desativado',
  'workspaceHooks.healthOk': 'OK',
  'workspaceHooks.healthWarning': 'Aviso',
  'workspaceHooks.healthBroken': 'Quebrado',
  'workspaceHooks.health.missing_executable': 'Executável não encontrado',
  'workspaceHooks.health.missing_script': 'Script não encontrado',
  'workspaceHooks.health.platform_path_mismatch':
    'O caminho aponta para outra plataforma',
  'workspaceHooks.health.legacy_ms_timeout':
    'O tempo limite parece milissegundos legado',
  'workspaceHooks.disabledByKey': 'Desativado nas configurações',
  'workspaceHooks.enable': 'Ativar hook',
  'workspaceHooks.disable': 'Desativar hook',
  'workspaceHooks.reinjectNote':
    'Armazenado em hooks.disabled, portanto permanece desativado mesmo que ferramentas externas reinjetem o hook.',
  'workspaceHooks.delete': 'Excluir',
  'workspaceHooks.deleteTitle': 'Excluir este hook?',
  'workspaceHooks.deleteDescription': (v) =>
    `Isso remove permanentemente o hook das configurações. Escopo: ${v?.scope ?? ''}.`,
  'workspaceHooks.deleteCancel': 'Cancelar',
  'workspaceHooks.deleteConfirm': 'Excluir das configurações',
  'workspaceHooks.emptyFiltered': 'Nenhum hook corresponde a este filtro.',
  'careMode.title': 'Modo de cuidado',
  'careMode.description':
    'Pré-definição amigável para idosos com um clique: texto maior, contraste mais alto, botões maiores, entrada de voz destacada e ações de mensagem sempre visíveis.',
  'careMode.statusOn': 'Ligado',
  'careMode.statusOff': 'Desligado',
  'careMode.toggleAria': 'Alternar modo de cuidado',
  'careMode.quickLabelOn': 'Modo de cuidado: Ligado',
  'careMode.quickLabelOff': 'Modo de cuidado',
  'careMode.quickActionTurnOff': 'Desativar modo de cuidado',
  'careMode.quickActionTurnOn': 'Ativar modo de cuidado',
  'careMode.feature.largeText': 'Texto grande e espaçamento',
  'careMode.feature.highContrast': 'Alto contraste',
  'careMode.feature.largeTargets': 'Botões grandes',
  'careMode.feature.visibleActions': 'Ações sempre visíveis',
  'spreadsheet.inspectorLabel': 'Detalhes da célula',
  'spreadsheet.formulaBarPlaceholder':
    'Selecione uma célula para inspecionar seu valor ou fórmula',
  'spreadsheet.cellAddress': (v) => `Célula ${v?.['address'] ?? ''}`,
  'spreadsheet.formulaLabel': 'Fórmula',
  'spreadsheet.valueLabel': 'Valor',
  'spreadsheet.emptyCell': 'Célula vazia',
  'spreadsheet.copyValue': 'Copiar valor',
  'spreadsheet.copyFormula': 'Copiar fórmula',
  'spreadsheet.copied': 'Copiado',
  'spreadsheet.expandCell': 'Expandir célula',
  'spreadsheet.cellDetailTitle': (v) => `Célula ${v?.['address'] ?? ''}`,
  'spreadsheet.resizeColumn': (v) =>
    `Redimensionar coluna ${v?.['column'] ?? ''}`,
  'spreadsheet.clearSelection': 'Limpar seleção',
  'csv.viewMode': 'Modo de visualização',
  'csv.viewTable': 'Tabela',
  'csv.viewSource': 'Fonte',
  'csv.firstRowHeader': 'Linha de cabeçalho',
  'csv.searchPlaceholder': 'Filtrar linhas…',
  'csv.clearSearch': 'Limpar filtro',
  'csv.copyTable': 'Copiar tabela',
  'csv.searchPreview': 'Pré-visualizar…',
  'csv.copyPreview': 'Copiar pré-visualização',
  'csv.previewCopied': 'Prévia copiada',
  'csv.previewCount': (v) =>
    `Prévia: ${v?.['matched'] === undefined ? '' : `${v['matched']} / `}${pluralPt(v?.['count'], 'linha', 'linhas')} · ${pluralPt(v?.['columns'], 'coluna', 'colunas')}`,
  'csv.noPreviewMatches': 'Nenhuma linha correspondente na prévia.',
  'csv.previewWithHeader':
    'O cabeçalho foi copiado com os resultados da prévia, não contabilizados nem filtrados.',
  'csv.previewWithoutHeader':
    'A primeira linha é dado. Apenas os resultados da prévia foram copiados.',
  'spreadsheet.previewRange': (v) =>
    `Exibindo apenas ${v?.['range']} nesta planilha. Fórmulas não são recalculadas.`,
  'csv.rowCount': (v) => pluralPt(v?.['count'], 'linha', 'linhas'),
  'csv.filteredRowCount': (v) =>
    `${v?.['matched'] ?? 0} / ${pluralPt(v?.['total'], 'linha', 'linhas')} linhas`,
  'csv.noMatches': 'Nenhuma linha corresponde ao filtro atual.',
  'csv.empty': 'Este arquivo está vazio.',
  'csv.tooLarge':
    'A prévia da tabela suporta arquivos CSV/TSV de até 10 MiB. Baixe o original para abri-lo.',
  'csv.sourceTooLarge':
    'A visualização de origem suporta arquivos de até 4 MiB. Permaneça na visualização de Tabela ou baixe o original.',
  'csv.truncatedCells': (v) =>
    `Linhas omitidas (limite: ${v?.['cells'] ?? 0} células). Baixe o original para todos os dados.`,
  'csv.truncatedColumns': (v) =>
    `Colunas omitidas (limite: ${v?.['columns'] ?? 0} colunas). Baixe o original para todos os dados.`,
  'csv.truncatedRows': (v) =>
    `Linhas omitidas (limite: ${v?.['rows'] ?? 0} linhas). Baixe o original para todos os dados.`,
  'csv.sortColumn': (v) => `Ordenar por ${v?.['column'] ?? ''}`,
  'csv.tableRegion': (v) =>
    `Pré-visualização da tabela de ${v?.['name'] ?? ''}`,
  'markdownTable.controls.clearAllFilters': 'Limpar todos os filtros',
  'markdownTable.controls.clearAllFiltersAria': (v) =>
    `Limpar ${pluralPt(v?.['count'], 'filtro ativo', 'filtros ativos')}`,
  'markdownTable.controls.searchPlaceholder': 'Buscar na tabela…',
  'markdownTable.controls.searchLabel': 'Buscar na tabela',
  'markdownTable.controls.clearSearch': 'Limpar busca da tabela',
  'markdownTable.controls.emptySearch': 'Nenhuma linha corresponde à pesquisa.',
  'sessionsOverview.progress.prFailingVerification': 'Verificação falhou',
  'sessionsOverview.prSubFilter.label': 'Bloqueadores de PR',
  'sessionsOverview.prSubFilter.toggle': 'Filtros de PR',
  'sessionsOverview.prSubFilter.all': 'Todos os PRs',
  'sessionsOverview.prSubFilter.conflict': 'Conflitos',
  'sessionsOverview.prSubFilter.failingCi': 'CI falhando',
  'sessionsOverview.prSubFilter.failingVerification': 'Verificação falhou',
  'sessionsOverview.prSubFilter.review': 'Comentários de revisão',
  'sessionsOverview.prSubFilter.mergeReady': 'Pronto para mesclar',
  'sessionsOverview.prBatch.trigger': 'Enviar PR em lote',
  'sessionsOverview.prBatch.title': 'Envio de PR em lote',
  'sessionsOverview.prBatch.description':
    'Envie um prompt de manutenção de PR para as sessões ociosas selecionadas. A troca de modelo opcional se aplica apenas a esta sessão e não altera seu modelo padrão.',
  'sessionsOverview.prBatch.templateLabel': 'Modelo de prompt',
  'sessionsOverview.prBatch.template.triple_fix':
    'Correção completa em 3 etapas',
  'sessionsOverview.prBatch.template.conflict': 'Resolva conflitos',
  'sessionsOverview.prBatch.template.ci_and_verify': 'Corrija CI e verificação',
  'sessionsOverview.prBatch.template.review_comments': 'Acomente revisões',
  'sessionsOverview.prBatch.template.custom': 'Personalizado',
  'sessionsOverview.prBatch.promptLabel': 'Prévia do prompt',
  'sessionsOverview.prBatch.promptPlaceholder':
    'Insira a instrução a ser enviada a cada sessão elegível…',
  'sessionsOverview.prBatch.modelLabel': 'Modelo de execução (opcional)',
  'sessionsOverview.prBatch.modelHint':
    'Aplica-se apenas a esta sessão; o modelo padrão permanece inalterado.',
  'sessionsOverview.prBatch.keepCurrentModel':
    'Manter o modelo da sessão atual',
  'sessionsOverview.prBatch.sessionsLabel': (v) =>
    `Sessões-alvo (${v?.['count'] ?? 0})`,
  'sessionsOverview.prBatch.summary': (v) =>
    `${v?.['succeeded'] ?? 0} de ${v?.['total'] ?? 0} enviados, ${v?.['failed'] ?? 0} falharam${Number(v?.['pending'] ?? 0) > 0 ? `, ${v?.['pending']} não confirmadas` : ''}`,
  'sessionsOverview.prBatch.confirm': (v) => `Enviar (${v?.['count'] ?? 0})`,
  'sessionsOverview.prBatch.abort': 'Parar o restante',
  'sessionsOverview.prBatch.retryFailed': (v) =>
    `Tentar novamente o falhado (${v?.['count'] ?? 0})`,
  'sessionsOverview.prBatch.status.eligible': 'Pronto',
  'sessionsOverview.prBatch.status.running': 'Enviando…',
  'sessionsOverview.prBatch.status.succeeded': 'Enviado',
  'sessionsOverview.prBatch.status.failed': 'Falhou',
  'sessionsOverview.prBatch.status.pending': 'Não confirmado',
  'sessionsOverview.prBatch.status.aborted': 'Parado',
  'sessionsOverview.prBatch.skip.busy': 'Pulou: ocupado ou aguardando',
  'sessionsOverview.prBatch.skip.managed_only': 'Pulou: indisponível aqui',
  'sessionsOverview.prBatch.skip.no_owned_pr':
    'Pulou: sem PR pertencente a esta sessão',
  'sessionsOverview.prBatch.skip.no_workspace': 'Pulou: sem espaço de trabalho',
  'sessionsOverview.prBatch.fail.modelSwitch':
    'Falha na troca de modelo; prompt não foi enviado',
  'sessionsOverview.prBatch.fail.prompt': 'Falha ao enviar prompt',
  'sessionsOverview.prBatch.pending.modelSwitch':
    'Troca de modelo não confirmada; o modelo pode já ter mudado e o prompt não foi enviado',
  'sessionsOverview.prBatch.pending.prompt':
    'Entrega do prompt não confirmada; a sessão pode já estar executando este prompt',
  'sessionsOverview.modelColumn': 'Modelo',
  'sessionsOverview.selectGroup': 'Selecionar grupo',
  'sessionsOverview.model.all': 'Todos os modelos',
  'sessionsOverview.model.channels': 'Todos os canais',
  'sessionsOverview.model.refresh': 'Atualizar modelos',
  'sessionsOverview.model.loading': 'Carregando modelos…',
  'sessionsOverview.model.switch': 'Alternar modelo',
  'sessionsOverview.model.hint':
    'Somente sessões prontas serão alteradas. Seu modelo padrão permanece o mesmo. Nenhum prompt será enviado.',
  'sessionsOverview.model.target': 'Modelo e canal de destino',
  'sessionsOverview.model.choose': 'Escolha um destino',
  'sessionsOverview.model.unknown': 'Desconhecido',
  'sessionsOverview.model.apply': 'Aplicar',
  'sessionsOverview.model.retry': 'Tentar novamente falhas',
  'sessionsOverview.model.running': 'Alterando…',
  'sessionsOverview.model.ready': 'Pronto',
  'sessionsOverview.model.busy': 'Pulou: ocupado',
  'sessionsOverview.model.offline': 'Pulou: desconectado',
  'sessionsOverview.model.unsupported': 'Pulou: não suportado',
  'sessionsOverview.model.unavailable': 'Pulou: indisponível',
  'sessionsOverview.model.unchanged': 'Já selecionado',
  'sessionsOverview.model.failed': 'Falhou',
  'sessionsOverview.model.pending': 'Ainda não confirmado',
  'sessionsOverview.model.applied': 'Aplicado',
  'sessionsOverview.model.changed': 'Pulou: sessão ocupada ou alterada',
  'sessionsOverview.status.error': 'Erro',
  'sessionsOverview.status.retrying': 'Tentando novamente',
  'sessionsOverview.filter.error': 'Erros',
  'sessionsOverview.filter.background': 'Segundo plano',
  'sessionsOverview.filter.prAttention': 'PR precisa de ação',
  'sessionsOverview.filter.prMerged': 'PR mesclado',
  'sessionsOverview.filter.waiting': 'Aguardando entrada',
  'sessionsOverview.view.sessions': 'Sessões',
  'sessionsOverview.view.subSessions': 'Subsessões',
  'sessionsOverview.view.supervisor': 'Triagem com IA',
  'supervisor.workspace': 'Escolha um espaço de trabalho confiável',
  'supervisor.unavailable':
    'Nenhuma sessão confiável disponível. Verifique os filtros ou atualize.',
  'supervisor.model': 'Escolha um modelo',
  'supervisor.modelUnavailable':
    'Modelo salvo indisponível. Escolha novamente.',
  'supervisor.noModels':
    'Nenhum modelo disponível. Verifique o espaço de trabalho e tente novamente.',
  'supervisor.loading': 'Carregando…',
  'supervisor.notice':
    'Selecione até 100 sessões em lotes de 24. A triagem envia identificadores, sinais PR e trechos delimitados de objetivos e últimas respostas para o modelo selecionado. A triagem não pode usar ferramentas.',
  'supervisor.coverage':
    'Sessões elegíveis apenas nos resultados carregados (outras páginas excluídas)',
  'supervisor.recent': 'Últimas 24 horas',
  'supervisor.idle': 'Inativo',
  'supervisor.openPr': 'Abrir PR',
  'supervisor.clear': 'Limpar seleção',
  'supervisor.progress': 'Processado com sucesso',
  'supervisor.cancelled': 'Cancelulado · Inacabado',
  'supervisor.cancel': 'Cancelar triagem',
  'supervisor.retry': 'Reexecutar apenas os que falharam',
  'supervisor.incompatible':
    'Divergência de rodadas. Atualize o SDK e o daemon ou selecione até 24 sessões.',
  'supervisor.run': 'Executar triagem',
  'supervisor.failure':
    'Triagem falhou. Verifique o suporte do modelo e do daemon e tente novamente.',
  'supervisor.decision': 'Precisa da sua decisão',
  'supervisor.followup': 'Sugestão de acompanhamento',
  'supervisor.waiting': 'Aguardando',
  'supervisor.running': 'Em execução',
  'supervisor.completed': 'Concluído',
  'supervisor.unknown': 'Desconhecido',
  'supervisor.excerpted': 'Com base em trechos · Ver sessão original',
  'supervisor.diagnostic.insufficient': 'Evidência insuficiente',
  'supervisor.diagnostic.uncertain': 'Modelo incerto',
  'supervisor.diagnostic.rateLimited':
    'Limite de requisições. Tente mais tarde.',
  'supervisor.diagnostic.timeout': 'Tempo de resposta esgotado',
  'supervisor.diagnostic.unavailable': 'Serviço indisponível',
  'supervisor.diagnostic.invalid': 'Resposta do modelo inválida',
  'supervisor.stale': 'Evidência desatualizada',
  'supervisor.uncovered': 'Não coberto',
  'supervisor.identityId': 'Identificador',
  'supervisor.followUp.pending': 'Verificando…',
  'supervisor.followUp.sent': 'Enviado',
  'supervisor.followUp.stale': 'Desatualizado',
  'supervisor.followUp.busy': 'Ocupado',
  'supervisor.followUp.watched': 'Já assistido',
  'supervisor.followUp.unavailable': 'Verificar novamente indisponível',
  'supervisor.followUp.failed': 'Falhou',
  'supervisor.followUp.unknown': 'Entrega desconhecida',
  'supervisor.followUp.blocker':
    'Descreva o bloqueio atual e a entrada de que você precisa. Não faça alterações.',
  'supervisor.followUp.delivery':
    'Liste o que foi entregue e o que resta em relação à meta original. Não faça alterações.',
  'supervisor.followUp.warning':
    'O acompanhamento usa as permissões de ferramentas da sessão original e não é somente leitura.',
  'supervisor.followUp.suggestion': 'Sugestão: ',
  'supervisor.followUp.useSuggestion': 'Usar sugestão',
  'supervisor.followUp.instruction': 'Instrução para as sessões acima',
  'supervisor.followUp.cancel': 'Cancelar',
  'supervisor.followUp.confirm': 'Confirmar nova verificação e acompanhamento',
  'supervisor.followUp.preview':
    'Pré-visualizar acompanhamento das sessões selecionadas',
  'sessionsOverview.view.switchLabel': 'Visualizar sessão',
  'sessionsOverview.subSessions.listLabel':
    'Subsessões agrupadas por espaço de trabalho e pai',
  'sessionsOverview.subSessions.parentUnknown': 'Sessão pai desconhecida',
  'sessionsOverview.subSessions.parentAmbiguous':
    'O pai corresponde a sessões em vários espaços de trabalho',
  'sessionsOverview.subSessions.parentMissing':
    'A sessão pai não está no catálogo carregado',
  'sessionsOverview.subSessions.parentWorkspaceNote': (v) =>
    `pai em ${v?.['name'] ?? ''}`,
  'sessionsOverview.subSessions.sessionLabel': 'Sessão',
  'sessionsOverview.subSessions.taskLabel': 'Tarefa',
  'sessionsOverview.subSessions.unknown': 'Desconhecida',
  'sessionsOverview.subSessions.taskUnknownWithReason': (v) =>
    `Desconhecido (${v?.['details'] ?? ''})`,
  'sessionsOverview.subSessions.reason.unsupported':
    'não relatado por este daemon',
  'sessionsOverview.subSessions.reason.loading': 'solicitando status da tarefa',
  'sessionsOverview.subSessions.reason.budget':
    'fora do orçamento de verificação de tarefas',
  'sessionsOverview.subSessions.reason.unavailable':
    'consulta da tarefa indisponível',
  'sessionsOverview.subSessions.reason.notRecorded':
    'nenhum registro de tarefa',
  'sessionsOverview.subSessions.reason.ambiguousParent':
    'espaço de trabalho pai ambíguo',
  'sessionsOverview.subSessions.reason.contactLost': 'contato perdido',
  'sessionsOverview.subSessions.tracking.noProgress': 'ainda sem progresso',
  'sessionsOverview.subSessions.tracking.lostContact':
    'reconectando com o fluxo de tarefas',
  'sessionsOverview.subSessions.unsupportedNotice':
    'Este daemon não reporta o status das tarefas de sub-sessão. A atividade da sessão é exibida, mas a entrega de tarefas é desconhecida.',
  'sessionsOverview.subSessions.unavailableNotice': (v) =>
    `Falha ao buscar tarefas para ${v?.['count'] ?? 0} sessões pai; a entrega de tarefas delas é exibida como desconhecida.`,
  'sessionsOverview.subSessions.budgetNotice': (v) =>
    `${v?.['count'] ?? 0} sessões pai estavam fora do orçamento de verificação de tarefas; a entrega de tarefas delas é exibida como desconhecida.`,
  'sessionsOverview.subSessions.scanBudgetNotice': (v) =>
    `${v?.['count'] ?? 0} sessões pai ativas não foram varridas em busca de tarefas de sub-sessão.`,
  'sessionsOverview.subSessions.loading': 'Carregando sub-sessões…',
  'sessionsOverview.subSessions.empty':
    'Nenhuma sub-sessão encontrada no escopo atual do espaço de trabalho.',
  'sessionsOverview.subSessions.noMatches':
    'Nenhuma sub-sessão corresponde ao filtro atual.',
  'sessionsOverview.subSessions.resetFilter': 'Redefinir filtro',
  'sessionsOverview.subSessions.openInPanel': 'Abrir no painel lateral',
  'sessionsOverview.subSessions.restoreAndSwitch':
    'Restaurar snapshot e alternar para esta sessão',
  'sessionsOverview.subSessions.openUnavailable':
    'Esta sessão não pode ser aberta daqui.',
  'sessionsOverview.subSessions.selectRow': (v) =>
    `Selecionar ${v?.['name'] ?? ''}`,
  'sessionsOverview.subSessions.selectAll':
    'Selecionar todas as sub-sessões visíveis',
  'sessionsOverview.subSessions.selectedCount': (v) =>
    `Selecionadas: ${v?.['count'] ?? 0}`,
  'sessionsOverview.subSessions.batchBarLabel': 'Ações em lote de sub-sessões',
  'sessionsOverview.subSessions.followUp': 'Acompanhar',
  'sessionsOverview.subSessions.followUpCount': (v) =>
    `Acompanhar (${v?.['count'] ?? 0})`,
  'sessionsOverview.subSessions.followUpHint':
    'Enviar um acompanhamento para as sub-sessões selecionadas',
  'sessionsOverview.subSessions.followUpDialogTitle':
    'Enviar um acompanhamento?',
  'sessionsOverview.subSessions.followUpDialogDescription': (v) =>
    `A mesma mensagem é enviada a ${v?.['count'] ?? 0} sub-sessões. Cada alvo executa sua própria vez e reporta seu próprio resultado.`,
  'sessionsOverview.subSessions.followUpPromptLabel':
    'Mensagem de acompanhamento',
  'sessionsOverview.subSessions.followUpPromptPlaceholder':
    'Escreva uma mensagem de acompanhamento…',
  'sessionsOverview.subSessions.followUpConfirm': (v) =>
    `Enviar (${v?.['count'] ?? 0})`,
  'sessionsOverview.subSessions.cancel': 'Cancelar',
  'sessionsOverview.subSessions.followUpBlockedSelected': (v) =>
    `${v?.['count'] ?? 0} linhas selecionadas não podem receber um acompanhamento e serão puladas.`,
  'sessionsOverview.subSessions.stop': 'Parar',
  'sessionsOverview.subSessions.stopCount': (v) =>
    `Parar (${v?.['count'] ?? 0})`,
  'sessionsOverview.subSessions.stopHint':
    'Cancelar turnos ativos nas sub-sessões selecionadas',
  'sessionsOverview.subSessions.stopDialogTitle':
    'Parar as sub-sessões selecionadas?',
  'sessionsOverview.subSessions.stopDialogDescription': (v) =>
    `Cancelar turnos ativos em ${v?.['count'] ?? 0} sub-sessões selecionadas? Suas sessões e histórico serão mantidos.`,
  'sessionsOverview.subSessions.followUpSucceeded': 'Enviado',
  'sessionsOverview.subSessions.stopSucceeded': 'Parado',
  'sessionsOverview.subSessions.resultFailed': (v) =>
    `Falhou: ${v?.['details'] ?? ''}`,
  'sessionsOverview.subSessions.batchResultsTitle': 'Resultados em lote',
  'sessionsOverview.subSessions.batchResultsSummary': (v) =>
    `${v?.['succeeded'] ?? 0} de ${v?.['total'] ?? 0} teve sucesso`,
  'sessionsOverview.subSessions.batchResultsDismiss': 'Rejeitar',
  'sessionsOverview.subSessions.blocked.capabilityMissing':
    'Este daemon não suporta acompanhamentos de sub-sessão.',
  'sessionsOverview.subSessions.blocked.linkedCapabilityMissing':
    'Acompanhamentos de daemon vinculado não estão disponíveis nesta conexão.',
  'sessionsOverview.subSessions.blocked.noCallerSession':
    'Abra uma sessão primeiro para enviar acompanhamentos.',
  'sessionsOverview.subSessions.blocked.workspaceLocked':
    'Esta visão só pode acompanhar sub-sessões no seu espaço de trabalho.',
  'sessionsOverview.subSessions.blocked.selfTarget':
    'A sessão atual não pode acompanhar a si mesma.',
  'sessionsOverview.subSessions.blocked.remoteUnavailable':
    'Esta sub-sessão vinculada não pode receber um acompanhamento.',
  'sessionsOverview.subSessions.blocked.sessionUnavailable':
    'Esta sub-sessão não pode receber um acompanhamento.',
  'sessionsOverview.subSessions.blocked.stopRemote':
    'As sub-sessões de daemon vinculadas não podem ser paradas daqui.',
  'sessionsOverview.subSessions.blocked.stopUnavailable':
    'Esta sub-sessão não pode ser parada daqui.',
  'sessionsOverview.groupByParent': 'Sub-sessões em grupo',
  'sessionsOverview.groupByParentHint':
    'Recolher sub-sessões sob a sessão pai dentro de cada espaço de trabalho',
  'sessionsOverview.groupByStack': 'Agrupar por pilha',
  'sessionsOverview.groupByStackHint':
    'Dobrar as sessões de cada pilha sob sua sessão mais baixa dentro de cada espaço de trabalho',
  'sessionsOverview.groupMergedCount': (v) =>
    `${v?.['merged'] ?? 0}/${v?.['count'] ?? 0} mescladas`,
  'sessionsOverview.groupMergeReadyCount': (v) => `${v?.['count'] ?? 0} pronta`,
  'sessionsOverview.groupBlockedCount': (v) => `${v?.['count'] ?? 0} bloqueada`,
  'sessionsOverview.stackUpstream': 'Montante',
  'sessionsOverview.stackDownstream': 'Montante inferior',
  'sessionsOverview.waitingUpstream': 'Aguardando upstream',
  'sessionsOverview.downstreamImpactCount': (v) =>
    `${v?.['count'] ?? 0} a jusante`,
  'sessionsOverview.stackOnly': 'Apenas pilha',
  'sessionsOverview.stackOnlyHint': 'Mostrar apenas sessões em uma pilha',
  'sessionsOverview.stackPosition': (v) =>
    `Pilha ${v?.['position'] ?? 0}/${v?.['count'] ?? 0}`,
  'sessionsOverview.stackMember': (v) =>
    `Abrir sessão empilhada: ${v?.['name'] ?? ''}`,
  'sessionsOverview.openStackPr': (v) => `Abrir PR ${v?.['name'] ?? ''}`,
  'sessionsOverview.stackCurrent': 'atual',
  'sessionsOverview.expandGroup': (v) =>
    `Expandir sub-sessões de ${v?.['name'] ?? ''}`,
  'sessionsOverview.collapseGroup': (v) =>
    `Colapsar sub-sessões de ${v?.['name'] ?? ''}`,
  'sessionsOverview.expandStackGroup': (v) =>
    `Expandir sessões empilhadas de ${v?.['name'] ?? ''}`,
  'sessionsOverview.collapseStackGroup': (v) =>
    `Colapsar sessões empilhadas de ${v?.['name'] ?? ''}`,
  'sessionsOverview.stackGroupCount': (v) =>
    pluralPt(v?.['count'], 'sessão empilhada', 'sessões empilhadas'),
  'sessionsOverview.childCount': (v) =>
    pluralPt(v?.['count'], 'subsessão', 'subsessões'),
  'sessionsOverview.childAttentionCount': (v) =>
    `${v?.['count'] ?? 0} aguardando`,
  'sessionsOverview.childErrorCount': (v) =>
    pluralPt(v?.['count'], 'erro', 'erros'),
  'sessionsOverview.childRunningCount': (v) =>
    `${v?.['count'] ?? 0} em execução`,
  'sessionsOverview.childBackgroundCount': (v) =>
    `${v?.['count'] ?? 0} segundo plano`,
  'sessionsOverview.childPrAttentionCount': (v) =>
    `${v?.['count'] ?? 0} alerta PR`,
  'sessionsOverview.subsessionBadge': 'Subsessão',
  'sessionsOverview.progress.queued': (v) => `+${v?.['count'] ?? 0} em fila`,
  'sessionsOverview.progress.background': 'Segundo plano',
  'sessionsOverview.progress.prConflict': 'Conflito PR',
  'sessionsOverview.progress.prFailingCi': (v) =>
    Number(v?.['count'] ?? 0) > 1
      ? `CI falhando (${v?.['count']})`
      : 'CI falhando',
  'sessionsOverview.progress.prChangesRequested': 'Alterações solicitadas',
  'sessionsOverview.progress.prUnresolvedThreads': (v) =>
    `${v?.['count'] ?? 0} não resolvidos`,
  'sessionsOverview.progress.prBehind': 'Atrasado em relação ao ramo',
  'sessionsOverview.progress.prBlocked': 'Fusão bloqueada',
  'sessionsOverview.progress.prReady': 'Pronto para fundir',
  'sessionsOverview.progress.prPendingCi': 'CI em execução',
  'sessionsOverview.progress.prMerged': 'PR fundido',
  'sessionsOverview.stopTurn': 'Parar turno',
  'sessionsOverview.stopTurnHint': 'Cancelar a vez ativa desta sessão',
  'sessionsOverview.bulkStop': 'Parar vez',
  'sessionsOverview.bulkStopCount': (v) => `Parar (${v?.['count'] ?? 0})`,
  'sessionsOverview.bulkStopHint': (v) =>
    `Cancelar as vezes ativas de ${pluralPt(v?.['count'], 'sessão selecionada', 'sessões selecionadas')}`,
  'sessionsOverview.confirmStopTitle': 'Parar a vez ativa?',
  'sessionsOverview.confirmStop': (v) =>
    `Cancelar a vez ativa em "${v?.['name'] ?? ''}"? A sessão e seu histórico serão mantidos.`,
  'sessionsOverview.confirmStopBulkTitle': (v) =>
    `Parar ${pluralPt(v?.['count'], 'sessão ativa', 'sessões ativas')}?`,
  'sessionsOverview.confirmStopBulk': (v) =>
    `Cancelar turnos ativos em ${pluralPt(v?.['count'], 'sessão selecionada', 'sessões selecionadas')}? Suas sessões e histórico serão mantidos.`,
  'sessionsOverview.stopFailed': 'Falha ao parar turno',
  'sessionsOverview.stopPartialFailure': (v) =>
    `Parou ${v?.['succeeded'] ?? 0} de ${v?.['total'] ?? 0} sessões; ${v?.['failed'] ?? 0} falharam (${v?.['details'] ?? ''})`,
  'sessionsOverview.stopBatchFailed': (v) =>
    `Falha ao parar ${pluralPt(v?.['failed'], 'sessão', 'sessões')} (${v?.['details'] ?? ''})`,
  'sessionsOverview.releaseSession': 'Liberar sessão',
  'sessionsOverview.releaseSessionHint':
    'Desocupe esta sessão ociosa da memória do daemon e libere seu slot ACP (o histórico permanece no disco)',
  'sessionsOverview.bulkRelease': 'Liberar',
  'sessionsOverview.bulkReleaseCount': (v) => `Liberar (${v?.['count'] ?? 0})`,
  'sessionsOverview.bulkReleaseHint': (v) =>
    `Desocupe ${pluralPt(v?.['count'], 'sessão ociosa', 'sessões ociosas')} da memória do daemon para liberar slots ACP`,
  'sessionsOverview.confirmReleaseTitle': 'Liberar sessão ociosa?',
  'sessionsOverview.confirmRelease': (v) =>
    `Remova "${v?.['name'] ?? ''}" da memória do daemon e libere sua vaga no ACP? O histórico persistido permanece no disco e pode ser reaberto mais tarde.`,
  'sessionsOverview.confirmReleaseBulkTitle': (v) =>
    `Soltar ${pluralPt(v?.['count'], 'sessão ociosa', 'sessões ociosas')}?`,
  'sessionsOverview.confirmReleaseBulk': (v) =>
    `Remova ${pluralPt(v?.['count'], 'sessão inativa selecionada', 'sessões inativas selecionadas')} da memória do daemon e libere suas vagas no ACP? O histórico persistido permanece no disco.`,
  'sessionsOverview.releaseFailed': 'Falha ao liberar a sessão',
  'sessionsOverview.releasePartialFailure': (v) =>
    `Libertou ${v?.['succeeded'] ?? 0} de ${v?.['total'] ?? 0} sessões; ${v?.['failed'] ?? 0} falharam (${v?.['details'] ?? ''})`,
  'sessionsOverview.releaseBatchFailed': (v) =>
    `Falha ao liberar ${pluralPt(v?.['failed'], 'sessão', 'sessões')} (${v?.['details'] ?? ''})`,
  'sessionsOverview.ambiguousSessionUnavailable':
    'Indisponível enquanto outro espaço de trabalho tem uma sessão ativa com o mesmo ID.',
  'sessionsOverview.sidePanelToggle': 'Painel lateral',
  'sessionsOverview.sidePanelToggleHint':
    'Abra as sessões clicadas em um painel lateral sem sair da visão geral',
  'sessionsOverview.viewMode': 'Modo de visualização de sessão',
  'sessionsOverview.viewList': 'Lista',
  'sessionsOverview.viewCards': 'Cartões de monitoramento',
  'sessionsOverview.viewCardsManagedHint':
    'Os cartões de monitoramento exibem apenas sessões locais e estão indisponíveis na visão Somente gerenciado.',
  'sessionsOverview.sidePaneRegion': 'Painel lateral da sessão',
  'sessionsOverview.sidePaneBack': 'Voltar para a visão geral',
  'sessionsOverview.sidePaneClose': 'Fechar painel lateral',
  'sessionsOverview.sidePaneOpenFull': 'Abrir em tela cheia',
  'sessionsOverview.sidePaneOpenNewTab': 'Abrir em nova aba',
  'sessionsOverview.sidePaneMoreActions': 'Mais ações',
  'sessionsOverview.sidePanePrevious': 'Sessão anterior (Alt+↑)',
  'sessionsOverview.sidePaneNext': 'Próxima sessão (Alt+↓)',
  'sessionsOverview.sidePaneResize':
    'Redimensionar a visão geral de sessões e o painel lateral',
  'sessionsOverview.sidePaneError': 'Falha ao renderizar sessão',
  'sessionsOverview.sidePaneArchivedNotice': 'Esta sessão foi arquivada.',
  'sessionsOverview.sidePaneQueueDone': 'A fila atual está vazia.',
  'sessionsOverview.staleRetainedNotice':
    'Exibindo as últimas sessões carregadas; os dados podem estar desatualizados.',
  'sessionsOverview.fleet.providerFilterLabel': 'Filtrar pela origem da sessão',
  'sessionsOverview.fleet.provider.all': 'Todos',
  'sessionsOverview.fleet.provider.local': 'Local',
  'sessionsOverview.fleet.provider.managed': 'Gerenciado',
  'sessionsOverview.fleet.attentionCountLabel': (v) =>
    `${v?.['count'] ?? 0} precisando de atenção`,
  'sessionsOverview.fleet.localSectionTitle': 'Sessões do Daemon local',
  'sessionsOverview.fleet.managedSectionTitle': 'Sessões do Agente Gerenciado',
  'sessionsOverview.fleet.providerBadge.local': 'Local',
  'sessionsOverview.fleet.providerBadge.managed': 'Gerenciado',
  'sessionsOverview.fleet.pendingQueueTitle': (v) =>
    `Aprovações e perguntas pendentes (${v?.['count'] ?? 0})`,
  'sessionsOverview.fleet.inbox': 'Aprovações e dúvidas',
  'sessionsOverview.fleet.inboxUnavailable':
    'A solicitação que você abriu não está mais disponível.',
  'sessionsOverview.fleet.inboxScope': (v) =>
    `Em todo o espaço de trabalho, verificações de até ${v?.['count'] ?? 0} das sessões não arquivadas mais recentemente que você pode acessar.`,
  'sessionsOverview.fleet.inboxMore':
    'Sessões mais antigas não estão incluídas.',
  'sessionsOverview.fleet.inboxPartial':
    'Os resultados podem estar incompletos. Alguns dados não puderam ser carregados ou o acesso está restrito.',
  'sessionsOverview.fleet.inboxEmpty':
    'Nenhum pedido pendente encontrado nas sessões verificadas.',
  'sessionsOverview.fleet.pendingApprovalBadge': 'Aprovação necessária',
  'sessionsOverview.fleet.pendingQuestionBadge': 'Pergunta',
  'sessionsOverview.fleet.childSessionBadge': 'Subtarefa',
  'sessionsOverview.fleet.respondAction': 'Responder',
  'sessionsOverview.fleet.openAction': 'Abrir',
  'sessionsOverview.fleet.noWorkspace': 'Sem espaço de trabalho gerenciado',
  'sessionsOverview.fleet.worktreeLabel': 'Árvore de trabalho',
  'sessionsOverview.fleet.worktreeState.preparing': 'Preparando',
  'sessionsOverview.fleet.worktreeState.failed': 'Falhou',
  'sessionsOverview.fleet.worktreeState.blocked': 'Bloqueado',
  'sessionsOverview.fleet.worktreeState.removing': 'Removendo',
  'sessionsOverview.fleet.worktreeState.removed': 'Removido',
  'sessionsOverview.fleet.sharedGitBadge':
    'Git local compartilhado (somente leitura)',
  'sessionsOverview.fleet.sharedGitDirty': (v) =>
    `${v?.['count'] ?? 0} alterações sem commit`,
  'sessionsOverview.fleet.sharedGitAhead': (v) =>
    `+${v?.['count'] ?? 0} à frente`,
  'sessionsOverview.fleet.sharedGitBehind': (v) =>
    `-${v?.['count'] ?? 0} atrás`,
  'sessionsOverview.fleet.readOnlyPrHint':
    'PR de leitura compartilhada correspondido a partir do ramo local compartilhado',
  'sessionsOverview.fleet.tasks.childAgents': (v) =>
    pluralPt(v?.['count'], 'Agente filho', 'Agentes filhos'),
  'sessionsOverview.fleet.tasks.backgroundShells': (v) =>
    pluralPt(
      v?.['count'],
      'Concha de segundo plano',
      'Conchas de segundo plano',
    ),
  'sessionsOverview.fleet.tasks.monitors': (v) =>
    pluralPt(v?.['count'], 'Monitor', 'Monitores'),
  'sessionsOverview.fleet.tasks.workflows': (v) =>
    pluralPt(v?.['count'], 'Fluxo de trabalho', 'Fluxos de trabalho'),
  'sessionsOverview.fleet.tasks.automationRuns': (v) =>
    pluralPt(v?.['count'], 'Execução de automação', 'Execuções de automação'),
  'sessionsOverview.fleet.tasks.channelDeliveries': (v) =>
    pluralPt(v?.['count'], 'Entrega de canal', 'Entregas de canal'),
  'sessionsOverview.fleet.tasks.other': (v) =>
    pluralPt(v?.['count'], 'Tarefa', 'Tarefas'),
  'sessionsOverview.fleet.tasks.failed': (v) => `${v?.['count'] ?? 0} falhadas`,
  'sessionsOverview.fleet.tasks.expand': (v) =>
    `Mostrar tarefas (${v?.['count'] ?? 0})`,
  'sessionsOverview.fleet.tasks.collapse': 'Esconder tarefas',
  'sessionsOverview.fleet.tasks.stopRequested': 'Parando',
  'sessionsOverview.fleet.tasks.openChild': 'Ver tarefas filhas',
  'sessionsOverview.fleet.tasks.more': (v) =>
    `+${pluralPt(v?.['count'], 'mais tarefa', 'mais tarefas')}`,
  'sessionsOverview.fleet.tasksUnknown': 'Tarefas não verificadas',
  'sessionsOverview.fleet.tasksTruncated': 'Mais tarefas não carregadas',
  'sessionsOverview.fleet.enrichmentNotice': (v) =>
    `${v?.['count'] ?? 0} Sessões gerenciadas ficaram fora do orçamento de verificação de tarefas; o status das tarefas delas é desconhecido.`,
  'sessionsOverview.fleet.activity.runningTool': (v) =>
    `Executando: ${v?.['name'] ?? ''}`,
  'sessionsOverview.fleet.loading': 'Carregando sessões gerenciadas…',
  'sessionsOverview.fleet.empty': 'Nenhuma sessão gerenciada ativa.',
  'sessionsOverview.fleet.noMatches':
    'Nenhuma sessão gerenciada corresponde ao filtro atual.',
  'sessionsOverview.fleet.loadFailed': 'Falha ao carregar sessões gerenciadas',
  'sessionsOverview.fleet.retry': 'Tentar novamente',
  'sessionsOverview.fleet.partialWarning': (v) =>
    `Alguns sinais da frota gerenciada estão indisponíveis (${v?.['details'] ?? ''}).`,
  'sessionsOverview.fleet.partialSignal.workspaces':
    'lista do espaço de trabalho',
  'sessionsOverview.fleet.partialSignal.worktrees': 'status da worktree',
  'sessionsOverview.fleet.partialSignal.actions': 'ações pendentes',
  'sessionsOverview.fleet.partialSignal.tasks': 'lista de tarefas',
  'sessionsOverview.fleet.partialSignal.activity': 'atividade da ferramenta',
  'sessionsOverview.fleet.partialSignal.localGit': 'Git local compartilhado',
  'sessionsOverview.fleet.truncatedNotice': (v) =>
    `Exibindo as primeiras ${v?.['count'] ?? 0} sessões gerenciadas ativas.`,
  'sessionsOverview.mobile.filters': 'Filtros',
  'sessionsOverview.mobile.filtersWithCount': (v) =>
    `Filtros (${v?.['count'] ?? 0} ativos)`,
  'sessionsOverview.mobile.clearSearch': 'Limpar busca',
  'sessionsOverview.mobile.moreStatuses': 'Mais',
  'sessionsOverview.mobile.resetFilters': 'Redefinir',
  'sessionsOverview.mobile.sectionStatus': 'Status',
  'sessionsOverview.mobile.sectionModel': 'Model e canal',
  'sessionsOverview.mobile.sectionGrouping': 'Agrupamento',
  'sessionsOverview.mobile.groupFlat': 'Plano',
  'sessionsOverview.mobile.groupParent': 'Pais e sub-sessões',
  'sessionsOverview.mobile.sectionSorting': 'Ordenar',
  'sessionsOverview.mobile.sortPriority': 'Prioridade (padrão)',
  'sessionsOverview.mobile.sortNewest': 'Atualizado recentemente',
  'sessionsOverview.mobile.sortOldest': 'Mais antigo atualizado',
  'sessionsOverview.mobile.showSessions': (v) =>
    `Mostrar ${pluralPt(v?.['count'], 'sessão', 'sessões')}`,
  'sessionsOverview.triage.label': 'Triagem de sessões',
  'sessionsOverview.triage.actionable': (v) => `Ação ${v?.['count'] ?? 0}`,
  'sessionsOverview.triage.question': 'Perguntas',
  'sessionsOverview.triage.approval': 'Aprovações',
  'sessionsOverview.triage.error': 'Erros',
  'sessionsOverview.triage.prAttention': 'PR precisa de ação',
  'sessionsOverview.mobile.selectMode': 'Selecionar sessões',
  'sessionsOverview.mobile.cancelSelection': 'Cancelar seleção',
  'sessionsOverview.mobile.selectedCount': (v) =>
    `${v?.['count'] ?? 0} selecionadas`,
  'sessionsOverview.mobile.selectedHiddenCollapsed': (v) =>
    `${v?.['count'] ?? 0} recolhido`,
  'sessionsOverview.mobile.selectAll': 'Selecionar todos',
  'sessionsOverview.mobile.clearSelection': 'Limpar seleção',
  'sessionsOverview.mobile.moreBatchActions': 'Mais ações em lote',
  'sessionsOverview.mobile.selectionBar': 'Seleção em lote',
  'sessionsOverview.mobile.sectionPageSize': 'Por página',
  'sessionsOverview.mobile.loadMore': (v) =>
    `Carregar mais (${v?.['count'] ?? 0} restantes)`,
  'sessionsOverview.mobile.loadedProgress': (v) =>
    `Exibindo ${v?.['count'] ?? 0} de ${v?.['total'] ?? 0}`,
  'transcriptTooLarge.title':
    'O histórico de sessões é muito grande para abrir',
  'transcriptTooLarge.description':
    'O histórico desta sessão excede o limite de indexação do daemon, portanto não pode ser aberto como está.',
  'transcriptTooLarge.sizeCaption':
    'Tamanho do histórico / limite de indexação',
  'transcriptTooLarge.measuredSizeCaption': 'Tamanho medido / limite',
  'transcriptTooLarge.compact': 'Compactar sem perdas e reabrir',
  'transcriptTooLarge.compacting': 'Compactando…',
  'transcriptTooLarge.compacted': (v) =>
    `Compactado: ${v?.['before'] ?? ''} → ${v?.['after'] ?? ''}. Reabrindo…`,
  'transcriptTooLarge.alreadyCompact':
    'Esta sessão não possui snapshots redundantes automaticamente liberáveis e ainda excede o limite de indexação.',
  'transcriptTooLarge.busy':
    'Esta sessão está sendo escrita por outro cliente agora. Tente novamente em breve.',
  'transcriptTooLarge.notFound': 'A sessão não existe mais no daemon.',
  'transcriptTooLarge.failed': (v) =>
    `Compactação falhou: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.reopenFailed': (v) =>
    `Reabertura falhou: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.retry': 'Tentar novamente',
  'transcriptTooLarge.reopen': 'Tentar reabrir',
  'transcriptTooLarge.upgradeHint':
    'Este daemon não suporta compactação online. Atualize o daemon ou baixe o transcrito abaixo e continue offline.',
  'transcriptTooLarge.download': 'Baixar transcrito',
  'transcriptTooLarge.downloading': 'Baixando…',
  'transcriptTooLarge.downloadFailed': (v) =>
    `Falha ao baixar: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.transientHint':
    'A indexação está temporariamente indisponível; uma nova abertura pode funcionar.',
  'worktreeOps.filter.label': 'Filtrar worktrees',
  'worktreeOps.filter.all': 'Todos',
  'worktreeOps.filter.safe': 'Seguro para remover',
  'worktreeOps.filter.terminalPr': 'PR mesclado / fechado',
  'worktreeOps.filter.noSession': 'Nenhuma sessão',
  'worktreeOps.filter.clean': 'Limpo',
  'worktreeOps.filter.dirty': 'Sujo',
  'worktreeOps.filter.stale7d': 'Inativo >7d',
  'worktreeOps.filter.stale7dHint':
    'Com base no carimbo de data/hora da atividade da última sessão vinculada',
  'worktreeOps.filter.empty': 'Nenhuma worktree corresponde a este filtro.',
  'worktreeOps.badge.mergedPr': 'PR mesclado',
  'worktreeOps.badge.closedPr': 'PR fechado',
  'worktreeOps.badge.runningSession': 'Sessão em execução',
  'worktreeOps.badge.stale7d': 'Inativo >7d',
  'worktreeOps.badge.safe': 'Seguro',
  'worktreeOps.select.rowLabel': (v) =>
    `Selecionar worktree ${v?.['name'] ?? ''}`,
  'worktreeOps.select.selectAllSafe': 'Selecionar todos os seguros',
  'worktreeOps.select.clear': 'Limpar seleção',
  'worktreeOps.select.summary': (v) =>
    `${v?.['selected'] ?? 0} selecionado · ${v?.['safe'] ?? 0} seguro`,
  'worktreeOps.action.safeRemove': (v) =>
    `Remover seguro (${v?.['count'] ?? 0})`,
  'worktreeOps.action.removeSelected': (v) =>
    `Remover selecionado (${v?.['count'] ?? 0})`,
  'worktreeOps.block.main': 'Protegido: worktree principal',
  'worktreeOps.block.current_workspace':
    'Protegido: checkout do espaço de trabalho ativo',
  'worktreeOps.block.bare': 'Protegido: repositório sem trabalho',
  'worktreeOps.block.locked': 'Protegido: worktree bloqueada',
  'worktreeOps.block.running_session': 'Protegido: sessão em execução anexada',
  'worktreeOps.block.dirty':
    'Protegido: alterações ainda não incluídas em um commit',
  'worktreeOps.block.status_pending': 'Verificando o status do Git…',
  'worktreeOps.block.status_unavailable':
    'Protegido: status do Git indisponível',
  'worktreeOps.wizard.previewTitle': (v) =>
    `Pré-visualizar remoção segura (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.previewNotice':
    'Remova apenas worktrees verificadas como seguras, sem forçar; trabalho não comprometido, checkouts principais e sessões em execução são sempre pulados.',
  'worktreeOps.wizard.protectedSummary': (v) => {
    const count = Number(v?.['count'] ?? 0);
    return count === 1
      ? '1 worktree protegida excluída automaticamente'
      : `${count} worktrees protegidas excluídas automaticamente`;
  },
  'worktreeOps.wizard.confirmRemove': (v) =>
    `Confirmar remoção (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.runningTitle': (v) =>
    `Removendo worktrees (${v?.['completed'] ?? 0}/${v?.['total'] ?? 0})`,
  'worktreeOps.wizard.stopRemaining': 'Parar o restante',
  'worktreeOps.wizard.stopping': 'Parando…',
  'worktreeOps.wizard.summaryTitle': 'Resumo da remoção em lote',
  'worktreeOps.wizard.statRemoved': (v) => `Removido: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.statSkipped': (v) => `Pulado: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.statRefused': (v) =>
    `Recusado / falhou: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.directoryRemains': (v) =>
    `${v?.['count'] ?? 0} removido do Git com o diretório ainda no disco`,
  'worktreeOps.wizard.refusedListTitle': 'Itens recusados ou falhados',
  'worktreeOps.wizard.skippedListTitle': 'Itens pulados',
  'worktreeOps.wizard.abortedReason': 'Parado antes da execução',
  'worktreeOps.wizard.done': 'Pronto',
  'daemonOps.sessions.filterLabel': 'Filtrar sessões ativas',
  'daemonOps.sessions.filter.all': 'Todas',
  'daemonOps.sessions.filter.running': 'Em execução',
  'daemonOps.sessions.filter.evicted': 'Evictado',
  'daemonOps.sessions.filter.releasable': 'Inativo / liberável',
  'daemonOps.sessions.filter.pending_permissions': 'Aguardando aprovações',
  'daemonOps.sessions.filterEmpty':
    'Nenhuma sessão ativa corresponde a este filtro.',
  'daemonOps.sessions.badge.evicted': (v) => `Evictado ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.queued': (v) => `Fila ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.longHeld': 'Retido',
  'daemonOps.sessions.badge.pendingPermissions': (v) =>
    `Aguardando aprovações ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.current': 'Abas atuais',
  'daemonOps.sessions.action.open': 'Abrir',
  'daemonOps.sessions.action.openAria': (v) =>
    `Abrir sessão ${v?.['name'] ?? ''}`,
  'daemonOps.sessions.action.cancel': 'Encerrar turno',
  'daemonOps.sessions.action.canceling': 'Parando…',
  'daemonOps.sessions.action.confirmCancel': 'Confirmar encerramento',
  'daemonOps.sessions.action.cancelPrompt':
    'Cancelar a vez ativa nesta sessão?',
  'daemonOps.sessions.action.canceled': 'Cancelamento do turno solicitado.',
  'daemonOps.sessions.action.release': 'Soltar',
  'daemonOps.sessions.action.releasing': 'Soltando…',
  'daemonOps.sessions.action.confirmRelease': 'Confirmar soltura',
  'daemonOps.sessions.action.releasePrompt':
    'Remover esta sessão ociosa da memória do daemon? O histórico salvo é preservado.',
  'daemonOps.sessions.action.released': 'Sessão removida da memória.',
  'daemonOps.sessions.action.releaseCurrentDisabled':
    'Ativo nesta aba; alterne sessões antes de liberar.',
  'daemonOps.sessions.action.releaseRunningRefused':
    'Interrompa a rodada em execução antes de liberar esta sessão.',
  'daemonOps.sessions.action.back': 'Voltar',
  'daemonOps.sessions.action.failed': (v) =>
    `Falha na ação: ${v?.['error'] ?? ''}`,
  'daemonOps.channel.restart': 'Reiniciar canal',
  'daemonOps.channel.restarting': 'Reiniciando…',
  'daemonOps.channel.retry': 'Tentar novamente o canal',
  'daemonOps.channel.restarted': (v) => `Reiniciado: ${v?.['channels'] ?? ''}`,
  'daemonOps.channel.partialFailure': (v) =>
    `Reciniciado ${v?.['ok'] ?? 0}; falhou: ${v?.['failed'] ?? ''}`,
  'daemonOps.channel.noneConfigured':
    'Nenhum canal configurado encontrado neste espaço de trabalho.',
  'daemonOps.channel.failed': (v) =>
    `Falha ao reiniciar o canal: ${v?.['error'] ?? ''}`,
  'daemonOps.workspaceStop.trigger': 'Parar execução',
  'daemonOps.workspaceStop.checking': 'Verificando execução…',
  'daemonOps.workspaceStop.confirm': 'Confirmar parada',
  'daemonOps.workspaceStop.stopping': 'Parando execução…',
  'daemonOps.workspaceStop.recheck': 'Verificar novamente',
  'daemonOps.workspaceStop.cancel': 'Cancelar',
  'daemonOps.workspaceStop.confirmSummary': (v) => {
    const count = Number(v?.['count'] ?? 0);
    if (count === 0) {
      return 'Parar este runtime do espaço de trabalho? Nenhuma sessão ativa será interrompida.';
    }
    return count === 1
      ? 'Parar este runtime do espaço de trabalho? 1 sessão ativa será interrompida.'
      : `Parar este runtime do espaço de trabalho? ${count} sessões ativas serão interrompidas.`;
  },
  'daemonOps.workspaceStop.blockedTitle':
    'Não é possível parar o runtime no momento:',
  'daemonOps.workspaceStop.notFound':
    'Este espaço de trabalho não possui runtime gerenciado parável.',
  'daemonOps.workspaceStop.unsupported':
    'Parar runtimes do espaço de trabalho não é suportado por este daemon.',
  'daemonOps.workspaceStop.staleConflict': (v) =>
    `O estado do espaço de trabalho mudou desde a prévia (${v?.['error'] ?? ''}). Verifique novamente antes de parar.`,
  'daemonOps.workspaceStop.stopped': (v) => {
    const count = Number(v?.['count'] ?? 0);
    if (count === 0)
      return 'O tempo de execução do espaço de trabalho foi interrompido.';
    return count === 1
      ? 'O tempo de execução do espaço de trabalho foi interrompido (1 sessão fechada).'
      : `O tempo de execução do espaço de trabalho foi interrompido (${count} sessões fechadas).`;
  },
  'daemonOps.workspaceStop.incomplete': (v) =>
    `A parada do tempo de execução não foi concluída corretamente: ${v?.['error'] ?? ''}`,
  'daemonOps.workspaceStop.failed': (v) =>
    `Falha ao parar o tempo de execução: ${v?.['error'] ?? ''}`,
  'daemonOps.workspaceStop.preflightFailed': (v) =>
    `Falha ao inspecionar o tempo de execução: ${v?.['error'] ?? ''}`,
  'sidebar.forkToManaged': 'Fork para Gerenciado',
  'forkToManaged.title': 'Sessão Fork para Gerenciado',
  'forkToManaged.description':
    'Crie uma nova sessão Gerenciada inicializada com um contexto resumido e anonimizado transferido desta sessão Local.',
  'forkToManaged.readOnlyNoticeTitle':
    'A sessão Local original permanece inalterada.',
  'forkToManaged.readOnlyNoticeBody':
    'O transcript JSONL Local é lido apenas em modo leitura e não será modificado, arquivado ou excluído.',
  'forkToManaged.loadingPreview': 'Extraindo resumo de contexto delimitado…',
  'forkToManaged.retryPreview': 'Tentar novamente.',
  'forkToManaged.sourceSessionLabel': 'Sessão Local de origem.',
  'forkToManaged.targetWorkspaceLabel':
    'Espaço de trabalho Gerenciado de destino.',
  'forkToManaged.targetWorkspacePlaceholder':
    'Selecione um espaço de trabalho Gerenciado',
  'forkToManaged.matchExactPath': 'Correspondido pelo caminho do diretório',
  'forkToManaged.matchDisplayName': 'Sugerido pelo nome do espaço de trabalho',
  'forkToManaged.matchDefault':
    'Não há correspondência exata de diretório — opção padrão selecionada',
  'forkToManaged.matchNone':
    'Nenhum diretório correspondente — escolha um espaço de trabalho de destino',
  'forkToManaged.noWorkspaces':
    'Nenhum espaço de trabalho gerenciado está pronto para criar sessões. Importe ou crie um espaço de trabalho gerenciado primeiro.',
  'forkToManaged.sessionTitleLabel': 'Título da nova sessão gerenciada',
  'forkToManaged.sessionTitlePlaceholder':
    'Insira um título para a sessão gerenciada',
  'forkToManaged.handoffContextLabel': 'Prévia do contexto de transferência',
  'forkToManaged.handoffContextHint':
    'Revise ou edite o resumo antes de criar a sessão gerenciada.',
  'forkToManaged.byteCounter': (vars) =>
    `${vars?.used ?? '0 B'} / ${vars?.limit ?? '32 KiB'}`,
  'forkToManaged.byteLimitExceeded': (vars) =>
    `O contexto excede o limite serializado de ${vars?.limit ?? '32 KiB'}. Encurte o texto antes de continuar.`,
  'forkToManaged.badgeTruncated': 'Truncado para o orçamento',
  'forkToManaged.badgeWindowed': 'Janela recente',
  'forkToManaged.badgeMessages': (vars) =>
    `${vars?.included ?? 0} de ${vars?.total ?? 0} mensagem`,
  'forkToManaged.badgeRedacted': (vars) =>
    `${vars?.count ?? 0} credenciais ocultadas`,
  'forkToManaged.badgeToolOutputsStripped': (vars) =>
    `${vars?.count ?? 0} saídas de ferramenta removidas`,
  'forkToManaged.deliveryModeLabel': 'Como iniciar a sessão Gerenciada',
  'forkToManaged.deliveryModeDraftTitle':
    'Abrir como rascunho do compositor (recomendado)',
  'forkToManaged.deliveryModeDraftDesc':
    'Cria uma sessão gerenciada limpa e coloca o resumo de transferência na caixa de entrada para você revisar ou adicionar instruções antes de enviar.',
  'forkToManaged.deliveryModeSubmitTitle': 'Criar e enviar imediatamente',
  'forkToManaged.deliveryModeSubmitDesc':
    'Cria a sessão gerenciada e envia o resumo de transferência como sua primeira resposta imediatamente.',
  'forkToManaged.cancel': 'Cancelar',
  'forkToManaged.confirmDraft': 'Duplicar e abrir rascunho',
  'forkToManaged.confirmSubmit': 'Duplicar e enviar',
  'forkToManaged.forking': 'Criando sessão gerenciada…',
  'forkToManaged.errorPreviewFailed':
    'Não foi possível carregar a prévia de cópia para esta sessão local.',
  'forkToManaged.errorSubmitFailed':
    'Não foi possível criar a sessão gerenciada.',
  'forkToManaged.errorUntrustedWorkspace':
    'Este espaço de trabalho local não é confiável e não pode ser copiado para o gerenciado.',
  'forkToManaged.errorSessionNotFound':
    'A transcrição da sessão local não foi encontrada neste espaço de trabalho.',
  'forkToManaged.errorInvalidSource':
    'A transcrição da sessão local não é um arquivo legível regular.',
  'forkToManaged.errorTargetUnavailable':
    'O espaço de trabalho gerenciado selecionado não pode aceitar novas sessões no momento.',
  'forkToManaged.errorIdempotencyConflict':
    'Um pedido de fork com parâmetros diferentes já usou esta chave de envio. Revise suas alterações e tente novamente.',
  'forkToManaged.errorManagedUnavailable':
    'O serviço gerenciado local está indisponível no momento.',
  'worktreeOps.block.other_workspace':
    'Protegido: outro espaço de trabalho registrado',
  'worktreeOps.block.other_workspace_session':
    'Protegido: sessão ativa em outro espaço de trabalho',
  'worktreeOps.scope.label': 'Escopo de worktree',
  'worktreeOps.scope.thisWorkspace': (v) =>
    `Este espaço de trabalho (${v?.['count'] ?? 0})`,
  'worktreeOps.scope.allInRepo': (v) =>
    `Tudo no repositório (${v?.['count'] ?? 0})`,
  'worktreeOps.badge.otherWorkspace': (v) =>
    `espaço de trabalho: ${v?.['name'] ?? ''}`,
  'worktreeOps.badge.ownerWorkspace': (v) => `em ${v?.['name'] ?? ''}`,
  'worktreeOps.badge.otherWorkspaceSession': 'Outro espaço de trabalho ativo',
  'worktreeOps.sessions.more': (v) => `+${v?.['count'] ?? 0} mais`,
  'worktreeOps.sessions.archivedCount': (v) =>
    `${v?.['count'] ?? 0} arquivados`,
  'worktreeOps.filter.blocked': 'Protegido',
  'worktreeOps.filter.occupied': 'Em uso',
  'worktreeOps.filter.ahead': 'À frente',
  'worktreeOps.block.ahead': 'Lote bloqueado: à frente do upstream',
  'worktreeOps.activity': 'Atividade da sessão',
  'worktreeOps.unknown': 'Desconhecido',
  'worktreeOps.pushUnknown': 'Status de push desconhecido',
  'worktreeOps.candidate': 'Candidato',
  'worktreeOps.openPr': 'Abrir PR',
  'worktreeOps.ownedPr': 'Propriedade',
  'worktreeOps.search': 'Caminho, ramo, sessão ou #PR',
  'worktreeOps.wizard.batchTitle': (v) =>
    `Remover prévia em lote (${v?.['count'] ?? 0})`,
  'worktreeOps.action.forceRemove': (v) =>
    `Remover à força (${v?.['count'] ?? 0})`,
  'worktreeOps.action.forceRemoveHint':
    'Espaços de trabalho recuperáveis bloqueados por verificações de sujo, travado ou indisponível',
  'worktreeOps.wizard.forceSectionTitle': (v) =>
    `Árvores de trabalho elegíveis para força (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.forceNotice':
    'A remoção forçada ignora verificações de sujeira, bloqueio, fusão e status. alterações ainda não incluídas em um commit nessas árvores de trabalho são descartadas permanentemente.',
  'worktreeOps.wizard.forceOptIn': (v) =>
    `Remover à força ${v?.['count'] ?? 0} árvore(s) de trabalho elegível(is)`,
  'worktreeOps.wizard.confirmForceRemove': (v) =>
    `Confirmar remoção à força (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.statForced': (v) =>
    `Removido à força: ${v?.['count'] ?? 0}`,
  'managedImport.menu.import': 'Importar para Gerenciado',
  'managedImport.menu.open': 'Abrir no Gerenciado',
  'managedImport.menu.importing': 'Importando para o gerenciado…',
  'managedImport.sidebar.openDialog':
    'Import espaços de trabalho e ativos locais',
  'managedImport.dialog.title':
    'Importar Espaços de Trabalho e Ativos Locais para o Gerenciado',
  'managedImport.dialog.description':
    'Compartilhe espaços de trabalho do daemon local confiáveis com o modo Gerenciado ou sincronize explicitamente habilidades, servidores MCP e ganchos do host no armazenamento isolado do Gerenciado.',
  'managedImport.tab.workspaces': 'Espaços de trabalho',
  'managedImport.tab.assets': 'Ativos locais',
  'managedImport.workspaces.empty':
    'Nenhum espaço de trabalho local confiável está disponível para importação.',
  'managedImport.workspaces.selectAll': 'Selecionar todos os não importados',
  'managedImport.workspaces.clearSelection': 'Limpar seleção',
  'managedImport.workspaces.importSelected': (v) =>
    `Selecionar importados (${v?.['count'] ?? 0})`,
  'managedImport.workspaces.importingSelected': 'Importando…',
  'managedImport.workspaces.status.imported': 'Importado',
  'managedImport.workspaces.status.notImported': 'Não importado',
  'managedImport.workspaces.status.importing': 'Importando…',
  'managedImport.workspaces.status.failed': 'Falha',
  'managedImport.workspaces.action.open': 'Abrir',
  'managedImport.workspaces.action.import': 'Importar',
  'managedImport.toast.imported': (v) =>
    `Importou "${v?.['name'] ?? ''}" para o Gerenciado.`,
  'managedImport.toast.opened': (v) =>
    `Abriu "${v?.['name'] ?? ''}" no Gerenciado.`,
  'managedImport.toast.failed': (v) =>
    `Falha ao importar "${v?.['name'] ?? ''}": ${v?.['error'] ?? ''}`,
  'managedImport.toast.batchComplete': (v) =>
    `Importação concluída no gerenciador: ${v?.['imported'] ?? 0} itens importados, ${v?.['reused'] ?? 0} já existentes, ${v?.['failed'] ?? 0} falhas.`,
  'managedImport.assets.targetWorkspace':
    'Espaço de trabalho de destino do Gerenciado',
  'managedImport.assets.skillDestination': 'Destino da habilidade',
  'managedImport.assets.skillTarget.workerHome':
    'Pasta do trabalhador isolado (todas as sessões do Gerenciado)',
  'managedImport.assets.skillTarget.workspace':
    'Espaço de trabalho local selecionado (.qwen/skills)',
  'managedImport.assets.refresh': 'Atualizar',
  'managedImport.assets.loading': 'Varrendo ativos do usuário local…',
  'managedImport.assets.unavailable':
    'A ponte de ativos locais não está disponível para este gateway Gerenciado.',
  'managedImport.assets.isolationNote':
    'O host ~/.qwen/ é somente leitura aqui. As habilidades são copiadas sem links simbólicos; MCP e hooks escrevem em manifestos Gerenciados isolados sem modificar as configurações do host.',
  'managedImport.assets.section.skills': 'Habilidades do Usuário',
  'managedImport.assets.section.mcp': 'Servidores MCP (Executável)',
  'managedImport.assets.section.hooks': 'Hooks (Executável)',
  'managedImport.assets.emptySection': 'Nenhum encontrado no host ~/.qwen/.',
  'managedImport.assets.status.synced': 'Sincronizado',
  'managedImport.assets.status.outdated': 'Atualização disponível',
  'managedImport.assets.status.conflict': 'Conflito',
  'managedImport.assets.status.notSynced': 'Não sincronizado',
  'managedImport.assets.status.incompatible': 'Incompatível',
  'managedImport.assets.confirmExecutableLabel':
    'Revisei os servidores MCP executáveis e ganchos selecionados e confirmo a sincronização deles para manifestos Gerenciados isolados.',
  'managedImport.assets.syncButton': (v) =>
    `Sincronizar selecionado (${v?.['count'] ?? 0})`,
  'managedImport.assets.syncing': 'Sincronizando…',
  'managedImport.assets.syncSuccess': (v) =>
    `Sincronizado ${v?.['synced'] ?? 0} item(${v?.['unchanged'] ?? 0} inalterado, ${v?.['conflicts'] ?? 0} conflito).`,
  'managedImport.assets.restartNotice':
    'As alterações do manifest MCP e do hook se aplicam aos trabalhadores do Managed Runtime iniciados recentemente.',
  'managedImport.assets.close': 'Fechar',
  'githubPrs.refresh': 'Atualizar',
  'githubPrs.refreshing': 'Atualizando…',
  'githubPrs.retry': 'Tentar novamente',
  'githubPrs.updatedAt': (v) => `Atualizado ${v?.['time'] ?? ''}`,
  'githubPrs.refreshFailed': 'Falha ao atualizar solicitações de pull',
  'workspacePrsS2.searchPlaceholder':
    'Buscar #número, título, branch ou autor…',
  'workspacePrsS2.searchAriaLabel': 'Filtrar pull requests',
  'workspacePrsS2.clearSearch': 'Limpar busca',
  'workspacePrsS2.searchLocalOnlyHint':
    'O traço "-" no início filtra a lista carregada localmente',
  'workspacePrsS2.stateGroupLabel': 'Estado do pull request',
  'workspacePrsS2.state.open': 'Abrir',
  'workspacePrsS2.state.merged': 'Fundido',
  'workspacePrsS2.state.closed': 'Fechado',
  'workspacePrsS2.filterGroupLabel': 'Filtros rápidos',
  'workspacePrsS2.filter.all': 'Todos',
  'workspacePrsS2.filter.mine': 'Meus PRs',
  'workspacePrsS2.filter.attention': 'Precisa de atenção',
  'workspacePrsS2.filter.ready_to_merge': 'Pronto para mesclar',
  'workspacePrsS2.filter.draft': 'Rascunho',
  'workspacePrsS2.filter.watching': 'Acompanhando',
  'workspacePrsS2.sortLabel': 'Ordem de classificação',
  'workspacePrsS2.sort.attentionFirst': 'Atenção primeiro',
  'workspacePrsS2.sort.updated': 'Atualizado recentemente',
  'workspacePrsS2.truncatedNotice': (v) =>
    `Exibindo os ${v?.count ?? 0} PRs mais recentes — a lista pode ser truncada`,
  'workspacePrsS2.truncatedAtCap': (v) =>
    `Exibindo os ${v?.count ?? 0} PRs mais recentes (limite máximo). Refine com busca ou "Meus PRs".`,
  'workspacePrsS2.loadMore': (v) => `Carregar mais (até ${v?.limit ?? 60})`,
  'workspacePrsS2.loadingMore': 'Carregando mais…',
  'workspacePrsS2.subtitleFiltered': (v) =>
    `${v?.visible ?? 0} de ${v?.total ?? 0}`,
  'workspacePrsS2.subtitleStateCount': (v) =>
    `${v?.count ?? 0} ${v?.state ?? ''}`,
  'workspacePrsS2.emptyFiltered':
    'Nenhum pull request corresponde aos filtros atuais',
  'workspacePrsS2.emptyState': (v) =>
    `Nenhum pull request no ${v?.state ?? ''}`,
  'workspacePrsS2.resetFilters': 'Redefinir filtros',
  'workspacePrsS2.badge.merged': 'Fundido',
  'workspacePrsS2.badge.closed': 'Fechado',
  'workspacePrsS2.stackedTargetTooltip': (v) => `Empilhado em ${v?.base ?? ''}`,
  'workspacePrsS2.linkedSessionBadge': (v) => `Sessão: ${v?.label ?? ''}`,
  'workspacePrsS2.linkedSessionExtra': (v) => `+${v?.count ?? 0}`,
  'workspacePrsS2.linkedSessionTitle': (v) =>
    `Ir para a sessão vinculada ${v?.label ?? ''}`,
  'workspacePrsS2.moreActions': (v) =>
    `Mais ações para o PR #${v?.number ?? ''}`,
  'workspacePrsS2.action.jumpToSession': (v) =>
    `Ir para a sessão: ${v?.label ?? ''}`,
  'workspacePrsS2.action.newWorktreeSession':
    'Nova sessão de worktree para este PR',
  'workspacePrsS2.action.bindToCurrentSession': 'Vincular à sessão atual',
  'workspacePrsS2.action.boundToCurrentSession': 'Vinculado à sessão atual',
  'workspacePrsS2.action.binding': 'Vinculando…',
  'workspacePrsS2.action.copyUrl': 'Copiar URL do PR',
  'workspacePrsS2.action.copyBranch': 'Copiar nome do ramo',
  'workspacePrsS2.action.openOnGitHub': 'Abrir no GitHub',
  'workspacePrsS2.feedback.copiedUrl': 'URL do PR copiada',
  'workspacePrsS2.feedback.copiedBranch': 'Nome do ramo copiado',
  'workspacePrsS2.feedback.copyFailed':
    'Não foi possível copiar para a área de transferência',
  'workspacePrsS2.feedback.boundSuccess': (v) =>
    `Limitado ao #${v?.number ?? ''} na sessão atual`,
  'workspacePrsS2.feedback.bindFailed': 'Falha ao vincular o PR à sessão atual',
  'workspacePrsS2.bindResolveTimeout': (v) =>
    `Timeout ao resolver o PR #${v?.number ?? ''} com o GitHub CLI (gh). Verifique sua conexão ou execute \`gh auth status\`, ou cole a URL completa do PR.`,
  'workspacePrsS2.bindResolveFailed': (v) =>
    `Não foi possível resolver o PR #${v?.number ?? ''} via GitHub CLI (gh). Verifique \`gh auth status\` ou cole a URL completa do PR.`,
  'githubPrDetail.back': 'Voltar para a lista',
  'githubPrDetail.openOnGitHub': 'Abrir no GitHub',
  'githubPrDetail.state.open': 'Abrir',
  'githubPrDetail.state.draft': 'Rascunho',
  'githubPrDetail.state.merged': 'Fundido',
  'githubPrDetail.state.closed': 'Fechado',
  'githubPrDetail.checks.none': 'Sem verificações',
  'githubPrDetail.files.heading': 'Arquivos alterados',
  'githubPrDetail.files.count': (v) =>
    pluralPt(v?.['count'], 'arquivo', 'arquivos'),
  'githubPrDetail.files.loading': 'Carregando arquivos alterados…',
  'githubPrDetail.files.empty':
    'Nenhum arquivo alterado foi relatado para este pull request.',
  'githubPrDetail.files.unavailable':
    'Os arquivos alterados não estão disponíveis neste espaço de trabalho.',
  'githubPrDetail.files.error': 'Falha ao carregar arquivos alterados.',
  'githubPrDetail.files.retry': 'Tentar novamente',
  'githubPrDetail.files.filterPlaceholder': 'Filtrar arquivos por caminho…',
  'githubPrDetail.files.filterAria': 'Filtre arquivos alterados por caminho',
  'githubPrDetail.files.filterClear': 'Limpar filtro de arquivos',
  'githubPrDetail.files.filterMatches': (v) =>
    `${v?.['shown'] ?? 0} de ${v?.['total'] ?? 0} exibidos`,
  'githubPrDetail.files.filterMatchesLoaded': (v) =>
    `${v?.['shown'] ?? 0} de ${v?.['total'] ?? 0} carregados e exibidos`,
  'githubPrDetail.files.filterNoMatches':
    'Nenhum arquivo alterado corresponde a esse filtro de caminho.',
  'githubPrDetail.files.filterNoMatchesLoaded':
    'Nenhum arquivo alterado carregado corresponde a esse filtro de caminho.',
  'githubPrDetail.files.truncated': (v) => {
    const n = Number(v?.['count'] ?? 0);
    return `+${n} mais ${n === 1 ? 'arquivo' : 'arquivos'} não exibidos — abra no GitHub para ver todos`;
  },
  'githubPrDetail.files.statusAdded': 'Somente adições',
  'githubPrDetail.files.statusDeleted': 'Somente exclusões',
  'githubPrDetail.files.statusModified': 'Modificado',
  'githubPrDetail.files.statusNeutral': 'Sem diferença de linhas',
  'githubPrDetail.headSha': (v) => `Compromisso ${v?.['sha'] ?? ''}`,
  'gitPrCreate.newPrButton': 'Novo PR',
  'gitPrCreate.draftCheckbox': 'Criar como rascunho',
  'gitPrCreate.submitDraft': 'Criar rascunho',
  'gitPrCreate.draftCreated': (v) =>
    `Pull Request de rascunho #${v?.['number'] ?? ''} criado`,
  'gitPrCreate.templateLoaded': 'Template de PR do repositório carregado',
  'prDecision.loading': 'Detalhes da decisão do PR sendo carregados…',
  'prDecision.error': 'Falha ao carregar os detalhes da decisão do PR.',
  'prDecision.retry': 'Tentar novamente',
  'prDecision.refresh': 'Atualizar',
  'prDecision.refreshing': 'Atualizando…',
  'prDecision.permission.admin': 'Administrador',
  'prDecision.permission.maintain': 'Manutenção',
  'prDecision.permission.write': 'Gravar',
  'prDecision.permission.triage': 'Triagem',
  'prDecision.permission.read': 'Somente leitura',
  'prDecision.forkBadge': 'Fork externo',
  'prDecision.diffScale': (v) =>
    `+${v?.['additions'] ?? 0} −${v?.['deletions'] ?? 0} (${v?.['files'] ?? 0} arquivos)`,
  'prDecision.mergeGate.clean': 'Pronto para mesclar',
  'prDecision.mergeGate.behind': 'Atrás do ramo base',
  'prDecision.mergeGate.dirty': 'Conflito de merge',
  'prDecision.mergeGate.blocked': 'Merge bloqueado',
  'prDecision.mergeGate.draft': 'PR em rascunho',
  'prDecision.mergeGate.unstable': 'Verificações instáveis',
  'prDecision.mergeGate.has_hooks': 'Hooks protegidos',
  'prDecision.mergeGate.unknown': 'Merge pendente',
  'prDecision.autoMergeOn': 'Merge automático ativado',
  'prDecision.approvedBy': (v) => `Aprovado por ${v?.['logins'] ?? ''}`,
  'prDecision.blockingReviewsCount': (v) =>
    `Revisões bloqueantes: ${v?.['count'] ?? 0}.`,
  'prDecision.unresolvedThreads': (v) =>
    `${v?.['count'] ?? 0} tópico(s) não resolvido(s)`,
  'prDecision.reports.heading': 'Relatórios de automação',
  'prDecision.reports.error': 'Relatórios de automação indisponíveis.',
  'prDecision.reports.status.passed': 'Aprovado',
  'prDecision.reports.status.blocked': 'Bloqueado',
  'prDecision.reports.status.warning': 'Aviso',
  'prDecision.reports.status.inconclusive': 'Conclusivo',
  'prDecision.reports.status.pending': 'Pendente',
  'prDecision.reports.status.stale': 'Desatualizado',
  'prDecision.reports.staleCommit': (v) =>
    `Desatualizado · construído sobre ${v?.['sha'] ?? ''}`,
  'prDecision.reports.showBody': 'Ver relatório',
  'prDecision.reports.hideBody': 'Ocultar relatório',
  'prDecision.reports.openReportAria': (v) =>
    `Abrir relatório ${v?.['name'] ?? ''} em uma nova aba`,
  'prDecision.reports.finding.critical': (v) => `Crítico: ${v?.['count'] ?? 0}`,
  'prDecision.reports.finding.high': (v) => `Alto: ${v?.['count'] ?? 0}`,
  'prDecision.reports.finding.medium': (v) => `Médio: ${v?.['count'] ?? 0}`,
  'prDecision.reports.finding.low': (v) => `Baixo: ${v?.['count'] ?? 0}`,
  'prDecision.reports.finding.suggestion': (v) =>
    `Sugestões: ${v?.['count'] ?? 0}`,
  'prDecision.verification.heading': 'Verificação em sandbox',
  'prDecision.verification.status.running': 'Em execução',
  'prDecision.verification.status.passed': 'Aprovado',
  'prDecision.verification.status.passed_with_findings': 'Aprovado com achados',
  'prDecision.verification.status.failed': 'Falhou',
  'prDecision.verification.status.inconclusive': 'Inconclusivo',
  'prDecision.verification.status.incomplete': 'Incompleto',
  'prDecision.verification.reason.merge_ready': 'Pronto para mesclar',
  'prDecision.verification.reason.findings': 'Achados',
  'prDecision.verification.reason.blocked': 'Bloqueado',
  'prDecision.verification.reason.flaky': 'Testes instáveis',
  'prDecision.verification.reason.build_failed': 'Build falhou',
  'prDecision.verification.reason.cancelled': 'Anulado',
  'prDecision.verification.reason.timeout': 'Expirado',
  'prDecision.verification.reason.infra_error': 'Erro de infraestrutura',
  'prDecision.verification.reason.skipped': 'Pulado',
  'prDecision.verification.reason.unavailable': 'Indisponível',
  'prDecision.verification.reason.inconclusive': 'Inconclusivo',
  'prDecision.verification.staleHead': (v) =>
    `Desatualizado · construído com ${v?.['sha'] ?? ''}`,
  'prDecision.verification.assertions': (v) =>
    `${v?.['passed'] ?? 0} aprovado · ${v?.['failed'] ?? 0} falhou · ${v?.['total'] ?? 0} total`,
  'prDecision.verification.updated': (v) => `Atualizado ${v?.['time'] ?? ''}`,
  'prDecision.verification.showBody': 'Ver relatório completo',
  'prDecision.verification.hideBody': 'Ocultar relatório completo',
  'prDecision.verification.openReportAria':
    'Abrir relatório de verificação em uma nova aba',
  'prDecision.verification.bodyTruncated': 'Relatório truncado.',
  'prDecision.verification.windowTruncated': 'Possivelmente substituído',
  'prDecision.verification.windowTruncatedHint':
    'O histórico de comentários foi truncado; pode existir um veredito de verificação mais recente no GitHub.',
  'prDecision.actions.review': 'Revisar',
  'prDecision.actions.merge': 'Mesclar',
  'prDecision.actions.dismiss': 'Rejeitar revisão',
  'prDecision.actions.updateBranch': 'Atualizar ramificação',
  'prDecision.actions.updatingBranch': 'Atualizando…',
  'prDecision.actions.rerunCi': 'Executar CI novamente',
  'prDecision.actions.rerunningCi': 'Executando…',
  'prDecision.actions.markReady': 'Marcar como pronto',
  'prDecision.actions.convertDraft': 'Converter para rascunho',
  'prDecision.actions.closePr': 'Fechar PR',
  'prDecision.actions.confirmClosePr': 'Confirmar fechamento',
  'prDecision.actions.cancel': 'Cancelar',
  'prDecision.actions.reopenPr': 'Reabrir PR',
  'prDecision.actions.labels': 'Rótulos',
  'prDecision.actions.addLabelPlaceholder': 'Adicionar rótulo existente…',
  'prDecision.actions.addLabelSubmit': 'Adicionar',
  'prDecision.actions.removeLabelAria': (v) =>
    `Remover rótulo ${v?.['label'] ?? ''}`,
  'prDecision.actions.branchUpdated':
    'Solicitação de atualização de ramificação.',
  'prDecision.actions.rerunQueued': (v) =>
    `Reexecução solicitada para ${v?.['count'] ?? 0} execução(ões) falhada(s).`,
  'prDecision.actions.reviewSubmitted': 'Revisão enviada.',
  'prDecision.actions.stateUpdated': 'Estado do PR atualizado.',
  'prDecision.actions.labelsUpdated': 'Rótulos atualizados.',
  'prDecision.actions.failed': 'Ação falhou.',
  'prDecision.actions.rerunFailed': (v) =>
    `Falha ao reexecutar ${v?.['count'] ?? 0} execução(ões).`,
  'prDecision.actions.mergeCompleted': 'PR mesclado.',
  'prDecision.actions.dismissCompleted': (v) =>
    `Rejeitado ${v?.['count'] ?? 0} revisão(ões) de bloqueio.`,
  'prDecision.actions.autoMergeEnabled': 'Fusão automática ativada.',
  'prDecision.actions.autoMergeDisabled': 'Fusão automática desativada.',
  'prDecision.actions.rerunMoreNotQueued': (v) =>
    `${v?.['count'] ?? 0} mais execução(ões) falha(da) não foram agendadas.`,
  'prDecision.checks.heading': 'Verificações',
  'prDecision.checks.summary': (v) =>
    `${v?.['failing'] ?? 0} falha(ndo) · ${v?.['pending'] ?? 0} pendente · ${v?.['passing'] ?? 0} passando`,
  'prDecision.checks.empty': 'Nenhuma verificação foi relatada.',
  'prDecision.checks.viewLogs': 'Logs',
  'prDecision.checks.truncated': 'Exibindo uma lista truncada de verificações.',
  'prDecision.discussion.heading': 'Descrição e discussão',
  'prDecision.discussion.commentsCount': (v) =>
    `${v?.['count'] ?? 0} item(s) recente(s)`,
  'prDecision.discussion.empty': 'Sem descrição ou comentários recentes.',
  'prDecision.reviewState.approved': 'Aprovado',
  'prDecision.reviewState.changesRequested': 'Alterações solicitadas',
  'prDecision.reviewState.commented': 'Comentado',
  'prDecision.reviewState.dismissed': 'Rejeitado',
  'prDecision.reviewState.pending': 'Aguardando',
  'prDecision.reviewDialog.title': (v) => `Revisar PR #${v?.['number'] ?? ''}`,
  'prDecision.reviewDialog.description': (v) =>
    `Enviando contra o commit ${v?.['sha'] ?? ''}. Se um commit mais novo for incorporado antes do envio, o GitHub rejeitará a revisão para evitar aprovações desatualizadas.`,
  'prDecision.reviewDialog.eventLabel': 'Decisão',
  'prDecision.reviewDialog.approve': 'Aprovar',
  'prDecision.reviewDialog.requestChanges': 'Solicitar alterações',
  'prDecision.reviewDialog.comment': 'Comentário',
  'prDecision.reviewDialog.bodyLabel': 'Comentário de revisão',
  'prDecision.reviewDialog.bodyPlaceholderApprove':
    'Resumo opcional para aprovação…',
  'prDecision.reviewDialog.bodyPlaceholderRequired':
    'Explique seu feedback (obrigatório)…',
  'prDecision.reviewDialog.bodyRequired':
    'Um comentário é obrigatório ao solicitar alterações ou comentar.',
  'prDecision.reviewDialog.submit': 'Enviar revisão',
  'prDecision.reviewDialog.submitting': 'Enviando…',
  'prDecision.headMismatch.warning':
    'O PR mudou enquanto este estava aberto. Recarregue o PR antes de enviar; seu rascunho será mantido.',
  'prDecision.headMismatch.reload': 'Recarregar o branch de origem',
  'prDecision.headChanged.warning': (v) =>
    `Este rascunho tem como alvo ${v?.['draftSha'] ?? ''}, mas o branch do PR agora está em ${v?.['newSha'] ?? ''}. Confirme o novo branch antes de enviar.`,
  'prDecision.headChanged.confirm': (v) => `Confirmar ${v?.['newSha'] ?? ''}`,
  'prPanel.tabs.ariaLabel': 'Seções do pull request',
  'prPanel.tabs.summary': 'Resumo',
  'prPanel.tabs.guide': 'Guia',
  'prPanel.tabs.changes': 'Alterações',
  'prPanel.actions.copyLink': 'Copiar link do PR',
  'prPanel.actions.linkCopied': 'Link do PR copiado',
  'prPanel.actions.copyFailed': 'Não foi possível copiar o link do PR',
  'prPanel.actions.openInPanel': 'Abrir no painel',
  'prPanel.actions.openInPanelFor': (v) =>
    `Abrir PR #${v?.['number'] ?? ''} no painel da direita`,
  'prPanel.actions.moreActions': 'Mais ações de PR',
  'prPanel.actions.editLabels': 'Editar rótulos',
  'prPanel.actions.closePrConfirmPrompt': (v) =>
    `Fechar pull request #${v?.['number'] ?? ''}?`,
  'prPanel.actions.addToChat': 'Adicionar ao chat',
  'prPanel.actions.addReportToChatAria': (v) =>
    `Adicionar relatório de ${v?.['name'] ?? ''} ao chat`,
  'prPanel.actions.addFileToChatAria': (v) =>
    `Adicionar ${v?.['path'] ?? ''} ao chat`,
  'prPanel.actions.addCommentToChatAria': (v) =>
    `Adicionar comentário de @${v?.['author'] ?? ''} ao chat`,
  'prPanel.actions.addBodyToChatAria':
    'Adicionar descrição do pull request ao chat',
  'prPanel.actions.addThreadToChatAria': (v) =>
    `Adicionar thread de revisão em ${v?.['path'] ?? ''} ao chat`,
  'prPanel.decisionUnsupported':
    'A visualização de decisão do PR exige um daemon mais recente.',
  'prPanel.checks.toggleAria': 'Detalhes das verificações do CI',
  'prPanel.checks.passingOnly': (v) => `${v?.['passing'] ?? 0} aprovado`,
  'prPanel.checks.failingCount': (v) => `${v?.['failing'] ?? 0} falhado`,
  'prPanel.checks.pendingCount': (v) => `${v?.['pending'] ?? 0} pendente`,
  'prPanel.discussion.heading': 'Discussão',
  'prPanel.discussion.loading': 'Carregando discussão…',
  'prPanel.discussion.error': 'Falha ao carregar a discussão completa.',
  'prPanel.discussion.retry': 'Tentar novamente',
  'prPanel.discussion.empty': 'Sem descrição ou discussão ainda.',
  'prPanel.discussion.filterAria': 'Filtrar itens da discussão',
  'prPanel.discussion.filter.all': 'Todos',
  'prPanel.discussion.filter.unresolved': (v) =>
    `Tópicos não resolvidos (${v?.['count'] ?? 0})`,
  'prPanel.discussion.filter.comments': 'Comentários e revisões',
  'prPanel.discussion.filterEmpty':
    'Nenhum item corresponde ao filtro selecionado.',
  'prPanel.discussion.openedBy': (v) =>
    `@${v?.['author'] ?? ''} abriu este pull request`,
  'prPanel.discussion.noDescription': 'Nenhuma descrição fornecida.',
  'prPanel.discussion.minimized': 'Comentário minimizado.',
  'prPanel.discussion.truncatedBody':
    'Conteúdo truncado — abra no GitHub para ver o texto completo.',
  'prPanel.discussion.expand': 'Expandir',
  'prPanel.discussion.collapse': 'Colapsar',
  'prPanel.discussion.openCommentAria': 'Abrir comentário no GitHub',
  'prPanel.discussion.loadOlder': 'Carregar comentários anteriores',
  'prPanel.discussion.loadingOlder': 'Carregando comentários mais antigos…',
  'prPanel.discussion.fallbackNotice':
    'Exibindo trechos recentes do resumo da PR.',
  'prPanel.discussion.reviewsTruncated':
    'Algumas avaliações anteriores foram omitidas.',
  'prPanel.discussion.threadsTruncated':
    'Algumas threads de avaliação foram omitidas.',
  'prPanel.discussion.thread.resolved': 'Resolvido',
  'prPanel.discussion.thread.unresolved': 'Não resolvido',
  'prPanel.discussion.thread.outdated': 'Desatualizado',
  'prPanel.discussion.thread.showDiff': 'Diferenças',
  'prPanel.discussion.thread.hideDiff': 'Ocultar diferenças',
  'prPanel.discussion.thread.showThread': (v) =>
    `Exibir thread resolvida (${v?.['count'] ?? 0})`,
  'prPanel.discussion.thread.hideThread': 'Ocultar thread',
  'prPanel.discussion.thread.commentsTruncated':
    'Respostas adicionais omitidas — abra no GitHub.',
  'prPanel.discussion.thread.generalFile': 'Revisar thread',
  'prPanel.discussion.composer.placeholder': 'Escreva um comentário…',
  'prPanel.discussion.composer.ariaLabel':
    'Adicionar um comentário a este pull request',
  'prPanel.discussion.composer.submit': 'Comentário',
  'prPanel.discussion.composer.submitting': 'Comentando…',
  'prPanel.discussion.composer.hint': 'Cmd/Ctrl+Enter para enviar',
  'prPanel.discussion.composer.failed': 'Falha ao enviar comentário.',
  'prPanel.discussion.thread.resolve': 'Resolver',
  'prPanel.discussion.thread.resolving': 'Resolvendo…',
  'prPanel.discussion.thread.unresolve': 'Desfazer resolução',
  'prPanel.discussion.thread.unresolving': 'Desfazendo resolução…',
  'prPanel.discussion.thread.resolutionFailed':
    'Falha ao atualizar o status do tópico de avaliação.',
  'prPanel.discussion.thread.reply': 'Responder',
  'prPanel.discussion.thread.replyPlaceholder': 'Escreva uma resposta…',
  'prPanel.discussion.thread.replyAria': (v) =>
    `Responder ao tópico de revisão ${v?.['path'] ?? ''}`,
  'prPanel.discussion.thread.replySubmit': 'Responder',
  'prPanel.discussion.thread.replySubmitting': 'Respondendo…',
  'prPanel.discussion.thread.replyCancel': 'Cancelar',
  'prPanel.discussion.thread.replyFailed': 'Falha ao enviar a resposta.',
  'prPanel.discussion.reaction.toggleAria': (v) =>
    `Alternar reação do ${v?.['emoji'] ?? ''} (${v?.['count'] ?? 0})`,
  'prPanel.discussion.reaction.addAria': 'Adicionar reação',
  'prPanel.discussion.reaction.pickerAria': 'Escolha uma reação',
  'prPanel.discussion.reaction.failed': 'Falha ao atualizar reação.',
  'prPanel.files.viewedCount': (v) =>
    `${v?.['viewed'] ?? 0}/${v?.['total'] ?? 0} visualizados`,
  'prPanel.files.viewedCountPartial': (v) =>
    `${v?.['viewed'] ?? 0} visualizado`,
  'prPanel.files.markViewedAria': (v) =>
    `Marcar ${v?.['path'] ?? ''} como visualizado`,
  'prPanel.files.unmarkViewedAria': (v) =>
    `Marcar ${v?.['path'] ?? ''} como não visualizado`,
  'prPanel.files.viewedTooltip': 'Visualizado no GitHub',
  'prPanel.files.markViewedTooltip': 'Marcar como visualizado',
  'prPanel.files.dismissedBadge': 'Alterado',
  'prPanel.files.dismissedTooltip':
    'Alterado desde que você visualizou este arquivo',
  'prPanel.files.viewedSyncFailed':
    'Não foi possível atualizar o estado de visualizado no GitHub.',
  'prPanel.files.viewedForbidden':
    'Permissão negada: não foi possível atualizar o estado de visualizado no GitHub.',
  'prPanel.changes.expandDiffAria': (v) =>
    `Expandir diferença para ${v?.['path'] ?? ''}`,
  'prPanel.changes.collapseDiffAria': (v) =>
    `Recolher diferença para ${v?.['path'] ?? ''}`,
  'prPanel.changes.loadingDiff': 'Carregando diferença…',
  'prPanel.changes.diffError': 'Falha ao carregar a diferença do arquivo.',
  'prPanel.changes.diffHeadMismatch':
    'Este pull request tem commits mais recentes. Atualize para visualizar a diferença atualizada.',
  'prPanel.changes.diffNotFound':
    'A diferença de arquivo não está mais disponível neste pull request.',
  'prPanel.changes.diffRetry': 'Tentar novamente',
  'prPanel.changes.diffRefresh': 'Atualizar',
  'prPanel.changes.binaryOrEmpty':
    'Arquivo binário ou nenhuma diferença textual disponível.',
  'prPanel.changes.renamedWithoutChanges':
    'Arquivo renomeado sem alterações de conteúdo.',
  'prPanel.changes.renamedFrom': (v) => `Renomeado de ${v?.['path'] ?? ''}`,
  'prPanel.changes.diffTooLarge':
    'A diferença é muito grande para exibir inline.',
  'prPanel.changes.diffTruncated':
    'Diferença truncada — abra no GitHub para ver todas as alterações.',
  'prPanel.changes.viewOnGitHub': 'Ver no GitHub',
  'prPanel.changes.diffRegionAria': (v) =>
    `Diferença unificada para ${v?.['path'] ?? ''}`,
  'prPanel.guide.unsupported':
    'O guia de revisão exige um daemon mais novo com geração de espaço de trabalho habilitada.',
  'prPanel.guide.loading': 'Verificando guia de revisão em cache…',
  'prPanel.guide.generating': 'Gerando guia de revisão…',
  'prPanel.guide.emptyTitle': 'Guia de Revisão com IA',
  'prPanel.guide.emptyDesc':
    'Organiza os arquivos alterados em uma tour ordenada com os principais pontos de revisão e edições mecânicas dobradas.',
  'prPanel.guide.generate': 'Gerar guia',
  'prPanel.guide.regenerate': 'Regenerar',
  'prPanel.guide.retry': 'Tentar novamente',
  'prPanel.guide.error': 'Falha ao carregar o guia de revisão.',
  'prPanel.guide.staleNotice': (v) =>
    `O guia é do commit ${v?.['cachedSha'] ?? ''}; o mais recente é ${v?.['headSha'] ?? ''}.`,
  'prPanel.guide.metaStats': (v) =>
    `${v?.['stops'] ?? 0} paradas · ${v?.['files'] ?? 0} arquivos`,
  'prPanel.guide.stopProgress': (v) =>
    `Parar ${v?.['current'] ?? 1} de ${v?.['total'] ?? 1}`,
  'prPanel.guide.prevStop': 'Parada anterior',
  'prPanel.guide.nextStop': 'Próxima parada',
  'prPanel.guide.nextStopNamed': (v) => `Próximo: ${v?.['title'] ?? ''}`,
  'prPanel.guide.toggleStopsList': 'Alternar lista de paradas',
  'prPanel.guide.lookClosely': 'Olhe de perto',
  'prPanel.guide.lookCloselyKind.risk': 'Risco',
  'prPanel.guide.lookCloselyKind.tradeoff': 'Compromisso',
  'prPanel.guide.lookCloselyKind.contract': 'Contrato',
  'prPanel.guide.lookCloselyKind.product': 'Chamada de produto',
  'prPanel.guide.lookCloselyKind.accessibility': 'Acessibilidade',
  'prPanel.guide.changesHeading': 'Principais alterações',
  'prPanel.guide.filesHeading': 'Arquivos neste ponto de parada',
  'prPanel.guide.openFileDiffAria': (v) =>
    `Examinar ${v?.['path'] ?? ''} em Alterações`,
  'prPanel.guide.questionsHeading': 'Perguntas a considerar',
  'prPanel.guide.askStop': 'Fazer perguntas sobre este ponto de parada',
  'prPanel.guide.mechanicalHeading': (v) =>
    `Alterações mecânicas (${v?.['count'] ?? 0})`,
  'prPanel.guide.mechanicalOnly':
    'Todos os arquivos alterados neste pull request são edições mecânicas.',
  'prPanel.guide.mechanicalReason.lockfile': 'Arquivo de bloqueio',
  'prPanel.guide.mechanicalReason.snapshot': 'Snapshot',
  'prPanel.guide.mechanicalReason.generated': 'Gerado',
  'prPanel.guide.mechanicalReason.rename_only': 'Renomeação pura',
  'prPanel.guide.mechanicalReason.mechanical': 'Mecânico',
  'prPanel.guide.filesTruncated':
    'PR grande: o guia cobre o primeiro lote de arquivos alterados; veja Alterações para a lista completa.',
  'prPanel.guide.fallbackStopTitle': 'Outros arquivos alterados',
  'prPanel.guide.fallbackStopSummary':
    'Arquivos alterados não agrupados em paradas anteriores.',
  'watchFleet.regionLabel': 'Monitorar e corrigir controles da frota',
  'watchFleet.selection.actionsLabel': 'Ações de seleção de PR',
  'watchFleet.selection.selectPr': (v) =>
    `Selecionar PR #${v?.['pr']}${v?.['repo'] ? ` (${v?.['repo']})` : ''}`,
  'watchFleet.selection.selectAll': (v) =>
    `Selecionar todos (${v?.['count'] ?? 0})`,
  'watchFleet.selection.selectedCount': (v) =>
    `${v?.['selected'] ?? 0}/${v?.['total'] ?? 0} selecionado`,
  'watchFleet.selection.startSelected': (v) =>
    `Selecionar watch (${v?.['count'] ?? 0})`,
  'watchFleet.selection.clear': 'Limpar seleção',
  'watchFleet.selection.retryFailed': (v) =>
    `Tentar novamente falhado (${v?.['count'] ?? 0})`,
  'watchFleet.filterLabel': 'Filtrar PRs por estado de decisão',
  'watchFleet.filter.all': 'Todos abertos',
  'watchFleet.filter.readyToMerge': 'Pronto para mesclar',
  'watchFleet.filter.needsHuman': 'Precisa de humano',
  'watchFleet.filter.auditing': 'Auditoria',
  'watchFleet.filter.active': 'Ativo',
  'watchFleet.filter.unwatched': 'Não observado',
  'watchFleet.queue.status': (v) =>
    `Executando ${v?.['running'] ?? 0}/${v?.['max'] ?? 0} · Em fila ${v?.['queued'] ?? 0}`,
  'watchFleet.queue.auditing': (v) => `Auditoria ${v?.['count'] ?? 0}`,
  'watchFleet.queue.paused': 'Pausado',
  'watchFleet.action.watchAll': (v) =>
    `Observar todos os PRs abertos (${v?.['count'] ?? 0})`,
  'watchFleet.action.watchAllEmpty': 'Todos os PRs abertos em acompanhamento',
  'watchFleet.action.watchAllUnavailable': 'Nenhum PR aberto iniciável',
  'watchFleet.action.watchAllRunning': (v) =>
    `Iniciando ${v?.['completed'] ?? 0}/${v?.['total'] ?? 0}…`,
  'watchFleet.action.pauseAll': 'Pausar todos',
  'watchFleet.action.pausing': 'Pausando…',
  'watchFleet.action.resumeAll': 'Retomar todos',
  'watchFleet.action.resuming': 'Retomando…',
  'watchFleet.mode.label': 'Modo de acompanhamento da automação',
  'watchFleet.mode.auto': 'Automático',
  'watchFleet.mode.autoHint':
    'Execute rodadas de correção automaticamente sem aguardar confirmação',
  'watchFleet.mode.ask': 'Perguntar',
  'watchFleet.mode.askHint':
    'Solicitar confirmação antes de aplicar alterações a cada rodada',
  'watchFleet.mode.directStartUnavailableHint':
    'O início direto pelo segundo plano não está disponível neste daemon; Auto/Perguntar e Auditoria no início são aplicados apenas quando o início direto é suportado',
  'watchFleet.option.strict': 'Rígido',
  'watchFleet.option.strictHint':
    'Exigir auditoria limpa e verificação do ambiente real para o HEAD atual',
  'watchFleet.option.strictUnavailable':
    'Rígido exige uma sessão vinculada e um daemon que suporte inícios Rígidos diretos.',
  'watchFleet.audit.phase.realVerification': 'Verificando em um ambiente real',
  'watchFleet.strict.blocked':
    'Estrito: aguardando auditoria HEAD atual, evidências reais e verificações de PR',
  'watchFleet.real.passed': 'Verificação aprovada',
  'watchFleet.real.failed': 'Verificação falhou',
  'watchFleet.real.blocked': 'Verificação bloqueada',
  'watchFleet.real.not_applicable': 'Verificação não se aplica',
  'watchFleet.real.inconclusive': 'Verificação inconclusiva',
  'watchFleet.option.auditOnStart': 'Auditoria ao iniciar',
  'watchFleet.option.auditOnStartHint':
    'Execute uma auditoria inicial de autoavaliação ao iniciar uma observação',
  'watchFleet.badge.readyToMerge': 'Pronto para mesclar',
  'watchFleet.badge.needsHuman': 'Necessita de humano',
  'watchFleet.badge.needsHumanCount': (v) =>
    `Necessita de humano (${v?.['count'] ?? 0})`,
  'watchFleet.badge.queued': 'Fila de espera',
  'watchFleet.badge.queuedPosition': (v) =>
    `Fila de espera #${v?.['position'] ?? 1}`,
  'watchFleet.badge.auto': 'Automático',
  'watchFleet.badge.ask': 'Perguntar',
  'watchFleet.badge.fixing': 'Consertando',
  'watchFleet.badge.auditing': 'Auditorizando',
  'watchFleet.badge.watching': 'Observando',
  'watchFleet.badge.unwatched': 'Não observado',
  'watchFleet.badge.starting': 'Iniciando…',
  'watchFleet.badge.conflict': 'Conflito de fusão',
  'watchFleet.badge.verificationFailed': 'Verificação falhou',
  'watchFleet.badge.blocked': 'Bloqueado',
  'watchFleet.badge.failed': 'Falhou',
  'watchFleet.action.merge': 'Mesclar',
  'watchFleet.batchMerge.action': (v) =>
    `Mesclar em lote (${v?.['count'] ?? 0})`,
  'watchFleet.batchMerge.titleSingle': (v) => `Mesclar PR #${v?.['pr'] ?? ''}`,
  'watchFleet.batchMerge.titleBatch': (v) =>
    `Mesclar PRs em lote (${v?.['count'] ?? 0})`,
  'watchFleet.batchMerge.description':
    'Cada PR é verificado quanto ao SHA HEAD mais recente e à possibilidade de mesclagem antes de serem mesclados sequencialmente.',
  'watchFleet.batchMerge.methodLabel': 'Método de mesclagem',
  'watchFleet.batchMerge.method.squash': 'Squash',
  'watchFleet.batchMerge.method.merge': 'Commit de mesclagem',
  'watchFleet.batchMerge.method.rebase': 'Rebase',
  'watchFleet.batchMerge.autoMergeFallback':
    'Ativar Mesclagem Automática se bloqueado por proteção de ramificação',
  'watchFleet.batchMerge.collisionSafeFirst':
    'Mesclar primeiro os PRs sem colisão',
  'watchFleet.batchMerge.collisionBadge': (v) =>
    `Colisão · ${v?.['prs'] ?? 2} PRs${v?.['files'] ? ` · compartilhado: ${v?.['files']}` : ''}`,
  'watchFleet.batchMerge.affectedByMerged': (v) =>
    `Provavelmente conflitado após o PR irmão #${v?.['pr'] ?? ''} ter sido mesclado neste lote`,
  'watchFleet.batchMerge.cascadeTitle': (v) =>
    `Acompanhamento do grupo de colisão (${v?.['count'] ?? 0} PRs afetados)`,
  'watchFleet.batchMerge.cascadeRefresh':
    'Atualizar a lista para verificar conflitos',
  'watchFleet.batchMerge.cascadeWatch': (v) =>
    `Monitorar PRs afetados (${v?.['count'] ?? 0})`,
  'watchFleet.batchMerge.confirmSingle': 'Confirmar merge',
  'watchFleet.batchMerge.confirmBatch': (v) =>
    `Confirmar merge (${v?.['count'] ?? 0})`,
  'watchFleet.batchMerge.stopRemaining': 'Parar o restante',
  'watchFleet.batchMerge.retryFailed': (v) =>
    `Tentar novamente falhado (${v?.['count'] ?? 0})`,
  'watchFleet.batchMerge.status.pending': 'Pendente',
  'watchFleet.batchMerge.status.running': 'Fundindo…',
  'watchFleet.batchMerge.status.merged': 'Fundido',
  'watchFleet.batchMerge.status.auto_merged': 'Fusão automática ativada',
  'watchFleet.batchMerge.status.failed': 'Falhou',
  'watchFleet.batchMerge.summary': (v) =>
    `Fusão concluída ${v?.['merged'] ?? 0} · Fusão automática ${v?.['autoMerged'] ?? 0} · Falhas ${v?.['failed'] ?? 0} / ${v?.['total'] ?? 0}`,
  'watchFleet.batchMerge.unavailable':
    'O cliente do daemon não está disponível para fusão.',
  'watchFleet.audit.phase.queued': 'Auditoria (Fila)',
  'watchFleet.audit.phase.openEndedProgress': (v) =>
    `Auditoria (Aberta ${v?.['completed'] ?? 0}/${v?.['required'] ?? 0})`,
  'watchFleet.audit.phase.openEnded': 'Auditoria (Aberta)',
  'watchFleet.audit.phase.adversarial': 'Auditoria Adversarial',
  'watchFleet.audit.phase.clean': 'Auditorizado ✓',
  'watchFleet.audit.phase.findingsDispatched': 'Achados de Auditoria',
  'watchFleet.audit.phase.needsHuman': 'Auditoria Precisa de Humano',
  'watchFleet.audit.phase.error': 'Erro de Auditoria',
  'watchFleet.audit.openSession': 'Sessão de auditoria',
  'watchFleet.audit.reaudit': 'Reauditar',
  'watchFleet.audit.reauditing': 'Auditoria em andamento…',
  'watchFleet.audit.rounds': (v) =>
    `Rodada ${v?.['current'] ?? 0}/${v?.['max'] ?? 0}`,
  'watchFleet.audit.verdict': (v) => `Último veredito: ${v?.['verdict'] ?? ''}`,
  'watchFleet.audit.verdict.clean': 'Limpo',
  'watchFleet.audit.verdict.findings': 'Achados',
  'watchFleet.audit.verdict.inconclusive': 'Indeterminado',
  'watchFleet.audit.adversarialPassed': 'Auditoria adversarial aprovada',
  'watchFleet.audit.collisionGroup': (v) =>
    `Arquivos compartilhados: ${v?.['files'] ?? 0} (${v?.['prs'] ?? 0} PRs)`,
  'watchFleet.audit.notice.started': 'Auditoria pós-correção iniciada.',
  'watchFleet.audit.notice.queued': 'Auditoria pós-correção agendada.',
  'watchFleet.audit.notice.alreadyRunning':
    'A auditoria já está em execução para este PR.',
  'watchFleet.audit.notice.alreadyClean':
    'Este commit raiz já foi auditado como limpo.',
  'watchFleet.notice.batchStarted': (v) => {
    const count = Number(v?.['started'] ?? 0);
    return count === 1
      ? 'Iniciado monitoramento de 1 PR aberto.'
      : `Iniciado monitoramento de ${count} PRs abertos.`;
  },
  'watchFleet.notice.batchStartedWithQueue': (v) => {
    const started = Number(v?.['started'] ?? 0);
    const queued = Number(v?.['queued'] ?? 0);
    return `Começou a acompanhar ${started} aberto ${started === 1 ? 'PR' : 'PRs'} (${queued} em fila).`;
  },
  'watchFleet.notice.batchDegraded': (v) =>
    `O início direto do segundo plano não está disponível neste daemon; ${v?.['started'] ?? 0}/${v?.['total'] ?? 0} PRs foram enviados sequencialmente via fallback de sessão.`,
  'watchFleet.notice.batchPartialFailure': (v) =>
    `Começou ${v?.['started'] ?? 0}/${v?.['total'] ?? 0} PRs; ${v?.['failed'] ?? 0} falhou.`,
  'watchFleet.notice.batchFailureLine': (v) =>
    `#${v?.['pr'] ?? ''}: ${v?.['error'] ?? ''}`,
  'watchFleet.notice.singleDegraded': (v) =>
    `O início do segundo plano direto não está disponível neste daemon; iniciou o PR #${v?.['pr'] ?? ''} via fallback de sessão.`,
  'watchFleet.notice.paused': 'Todas as observações de PR foram pausadas.',
  'watchFleet.notice.resumed': 'Os PRs voltaram a ser monitorados.',
  'watchFleet.notice.controlUnsupported':
    'A pausa/retomada da Frota não é suportada por este daemon.',
  'watchFleet.notice.fleetActionFailed': (v) =>
    `A ação da Frota falhou: ${v?.['error'] ?? ''}`,
  'watchFleet.notice.dismiss': 'Desprezar aviso',
  'watchFleet.empty.filtered':
    'Nenhum PR aberto corresponde a esta visão de decisão.',
  'watchFleet.action.startDirectHint': (v) =>
    `Começar a monitorar o PR #${v?.['number'] ?? ''} em segundo plano sem sair desta visão`,
  'watchFix.checks.unchanged': (v) => {
    const count = Number(v?.['count'] ?? 0);
    return `PR #${v?.['pr'] ?? ''} · ${count} sem alterações no monitor ${count === 1 ? 'verificar' : 'verificações'}`;
  },
  'watchFix.checks.expand': 'Expandir verificações de watch não alteradas',
  'watchFix.checks.collapse': 'Colapsar verificações de watch não alteradas',
  'resources.title': 'Recursos de execução',
  'resources.description': 'As ações em massa se aplicam a todas as páginas.',
  'resources.shared': 'Processo compartilhado',
  'resources.processes': 'Processos identificados',
  'resources.reclaimable': 'Memória recuperável estimada',
  'resources.none': 'Nenhum recurso de execução ainda',
  'resources.details': 'Detalhes',
  'resources.unavailable':
    'Inventário de execução indisponível. Verifique o acesso e a versão do serviço; os diagnósticos continuam disponíveis.',
  'resources.search': 'Buscar execuções',
  'resources.sort': 'Ordenar execuções',
  'resources.memory': 'Maior memória primeiro',
  'resources.recent': 'Mais recentes primeiro',
  'resources.active': 'Última atividade:',
  'resources.showRetired': 'Mostrar desativados',
  'resources.empty': 'Nenhuma execução encontrada',
  'resources.idle': 'Inativo',
  'resources.busy': 'Ocupado',
  'resources.unknown': 'Desconhecido',
  'resources.retired': 'Desativado',
  'resources.release': 'Soltar',
  'resources.workspace': 'Soltar tempo ocioso no espaço de trabalho',
  'resources.all': 'Soltar todos os correspondentes ociosos',
  'resources.preview': (v) =>
    `Soltar ${v?.['count']} runtimes? RSS estimado: ${v?.['total']}`,
  'resources.notice':
    'Sessões e arquivos do espaço de trabalho são preservados. Runtimes reiniciam sob demanda. Runtimes ocupados serão pulados.',
  'resources.pending': 'Soltando…',
  'resources.confirm': 'Confirmar soltura',
  'resources.released': 'Soltado',
  'resources.skipped': 'Não soltado',
  'managed.prListExpired':
    'Esta lista expirou. Recarregue para carregá-la novamente.',
  'managed.prListTimeout':
    'A renovação expirou. Exibindo o último resultado bem-sucedido.',
  'managed.prPreview': 'Pré-visualização rápida do PR',
  'managed.prPreviewFull': 'Abrir lista completa',
  'managed.prPreviewLoad': 'Carregar CI',
  'managed.prPreviewRetry': 'Tentar novamente o CI',
  'managed.prPreviewCoverage': 'CI confirmado',
  'managed.prPreviewLimit':
    'Somente os 30 PRs mais recentes são exibidos. Abra a lista completa para todos os filtros e ações.',
  'managed.prPreviewNotice':
    'Prévia somente leitura. Abra a lista completa para todos os filtros e ações.',
  'managed.prPreviewExpired': 'Priva expirada. Atualize para tentar novamente.',
  'managed.prPreviewError':
    'Prévia indisponível. É necessário um espaço de trabalho local, um repositório público no github.com e um token de espaço de trabalho. Abra a lista completa para verificar as credenciais.',
  'managed.prPreviewAll': 'Todos',
  'managed.prPreviewDraft': 'Rascunho',
  'managed.prPreviewNone': 'Sem verificações',
  'managed.prPreviewUnavailable': 'CI temporariamente indisponível',
  'managed.prPreviewEmpty': 'Nenhum PR correspondente',
  'managedLocalOps.title': 'Runtime gerenciado local',
  'managedLocalOps.subtitle':
    'Plano de controle Java, Harness hospedado, armazenamento H2 e assunção de lease de reinício',
  'managedLocalOps.subtitleMysql':
    'Plano de controle Java, Harness hospedado, armazenamento MySQL e reassunção de aluguéis de reinício',
  'managedLocalOps.openDialogButton': 'Status do serviço local',
  'managedLocalOps.dialogDescription':
    'Verifique o status do serviço local e gerencie os recursos de execução.',
  'managedLocalOps.refresh': 'Atualizar',
  'managedLocalOps.refreshing': 'Atualizando…',
  'managedLocalOps.loading': 'Carregando diagnósticos locais do Managed…',
  'managedLocalOps.loadFailed':
    'Falha ao carregar diagnósticos locais do Managed',
  'managedLocalOps.status.ok': 'Saúde normal',
  'managedLocalOps.status.degraded': 'Degradação',
  'managedLocalOps.status.error': 'Não saudável',
  'managedLocalOps.java.title': 'Plano de controle Java',
  'managedLocalOps.java.readiness': 'Prontidão',
  'managedLocalOps.java.status.up': 'Pronto (ACIMA)',
  'managedLocalOps.java.status.down': 'Não pronto (ABAIXO)',
  'managedLocalOps.java.status.degraded': 'Degradação',
  'managedLocalOps.java.status.unreachable': 'Inacessível',
  'managedLocalOps.java.components': 'Verificações do atuador',
  'managedLocalOps.java.latency': 'Latência da sonda',
  'managedLocalOps.java.latencyValue': (v) => `${v?.['ms'] ?? 0} ms`,
  'managedLocalOps.java.process': 'Processo',
  'managedLocalOps.harness.title': 'Harness gerenciado',
  'managedLocalOps.harness.status.ok': 'Aceitando trabalho',
  'managedLocalOps.harness.status.draining': 'Drenando',
  'managedLocalOps.harness.status.degraded': 'Degradação',
  'managedLocalOps.harness.status.unavailable': 'Indisponível',
  'managedLocalOps.harness.state': 'Estado',
  'managedLocalOps.harness.pollStatus': 'Consultar status',
  'managedLocalOps.harness.lastPoll': 'Última consulta',
  'managedLocalOps.harness.stale': 'Arquivo de saúde está desatualizado',
  'managedLocalOps.processAlive': (v) => `PID ${v?.['pid'] ?? ''} (ativo)`,
  'managedLocalOps.processExited': (v) => `PID ${v?.['pid'] ?? ''} (saiu)`,
  'managedLocalOps.processUnknown': (v) => `PID ${v?.['pid'] ?? ''}`,
  'managedLocalOps.storage.title': 'Armazenamento gerenciado',
  'managedLocalOps.storage.dataDir': 'Diretório de dados',
  'managedLocalOps.storage.totalSize': 'Tamanho total dos dados',
  'managedLocalOps.storage.databaseBackend': 'Banco de dados',
  'managedLocalOps.storage.databaseSize': 'Banco de dados H2',
  'managedLocalOps.storage.logsSize': 'Arquivos de log',
  'managedLocalOps.storage.diskFree': 'Espaço disponível em disco',
  'managedLocalOps.storage.diskUsage': (v) =>
    `${v?.['free'] ?? ''} livres de ${v?.['total'] ?? ''} (${v?.['percent'] ?? 0}% utilizados)`,
  'managedLocalOps.storage.partial': 'Parcial (varredura limitada)',
  'managedLocalOps.workers.title':
    'Trabalhadores duráveis e assunção de aluguel',
  'managedLocalOps.workers.summary': 'Trabalhadores persistidos',
  'managedLocalOps.workers.summaryCounts': (v) =>
    `${v?.['alive'] ?? 0} ativos / ${v?.['total'] ?? 0} total (${v?.['ready'] ?? 0} prontos, ${v?.['stale'] ?? 0} obsoletos, ${v?.['retired'] ?? 0} aposentados)`,
  'managedLocalOps.workers.none':
    'Nenhum trabalhador durável persistido registrado ainda.',
  'managedLocalOps.workers.truncated':
    'Escaneado limitado aos 256 registros de trabalhador mais recentes',
  'managedLocalOps.workers.itemsTruncated':
    'Exibindo os primeiros 50 trabalhadores resumidos',
  'managedLocalOps.workers.aliveTag': 'ativo',
  'managedLocalOps.workers.staleTag': 'obsoleto',
  'managedLocalOps.takeover.phase': 'Aluguel do escritor SQL',
  'managedLocalOps.takeover.steady': (v) =>
    `Estável (janela de aluguel de ${v?.['seconds'] ?? 60}s)`,
  'managedLocalOps.takeover.settling': (v) =>
    `Concluída a tomada de controle — ${v?.['remaining'] ?? 0}s restantes`,
  'managedLocalOps.takeover.banner': (v) =>
    `Tomada de controle do aluguel do escritor SQL após reinício em andamento: ~${v?.['remaining'] ?? 0}s restantes (${v?.['workers'] ?? 0} trabalhador durável sobrevivente adotável).`,
  'managedLocalOps.logs.title': 'Rastros de cauda sanitizados',
  'managedLocalOps.logs.source.server': 'Rastro do servidor Java',
  'managedLocalOps.logs.source.harness': 'Rastro do Harness hospedado',
  'managedLocalOps.logs.load': 'Carregar rastros',
  'managedLocalOps.logs.reload': 'Atualizar rastros',
  'managedLocalOps.logs.hide': 'Ocultar rastros',
  'managedLocalOps.logs.copy': 'Copiar rastros',
  'managedLocalOps.logs.copied': 'Copiado',
  'managedLocalOps.logs.loading': 'Carregando logs de cauda sanitizados…',
  'managedLocalOps.logs.empty': 'O arquivo de log está atualmente vazio.',
  'managedLocalOps.logs.unavailable': 'Indisponível',
  'managedLocalOps.logs.loadFailed': 'Falha ao carregar os logs',
  'managedLocalOps.logs.meta': (v) =>
    `${v?.['lines'] ?? 0} linhas · ${v?.['size'] ?? ''}`,
  'managedLocalOps.logs.truncated': 'Truncado para cauda limitada',
  'managedLocalOps.logs.redacted': (v) =>
    `${v?.['count'] ?? 0} linhas removidas`,
  'managedLocalOps.none': 'Nenhum',
  'managedLocalOps.issue.inspect': 'Inspecionar runtime gerenciado',
  'managedLocalOps.runtime.title': 'Runtime e configurações',
  'managedLocalOps.runtime.totalRss': 'RSS do stack gerenciado',
  'managedLocalOps.runtime.approvalMode': 'Modo de aprovação',
  'managedLocalOps.runtime.models': 'Modelos',
  'managedLocalOps.runtime.modelsValue': (v) =>
    `${v?.['count'] ?? 0} configurado`,
  'managedLocalOps.runtime.modelsWithDefault': (v) =>
    `${v?.['count'] ?? 0} · padrão ${v?.['defaultModel'] ?? ''}`,
  'managedLocalOps.runtime.javaRuntime': 'Runtime Java',
  'managedLocalOps.runtime.javaSource.bundled': 'empacotado',
  'managedLocalOps.runtime.javaSource.system': 'sistema',
  'managedLocalOps.runtime.serverBuild': 'JAR do servidor',
  'managedLocalOps.runtime.bridges': 'pontes locais',
  'managedLocalOps.runtime.bridgeOn': 'ligado',
  'managedLocalOps.runtime.bridgeOff': 'desligado',
  'managedLocalOps.harness.suspension': 'Suspensão / abertura fria',
  'managedLocalOps.harness.suspensionSummary': (v) =>
    `${v?.['clean'] ?? 0} suspenso · ${v?.['coldOpens'] ?? 0} aberturas frias`,
  'managedLocalOps.harness.suspensionSummaryWithAvg': (v) =>
    `${v?.['clean'] ?? 0} suspenso · ${v?.['coldOpens'] ?? 0} aberturas frias (média ${v?.['avgMs'] ?? 0} ms)`,
  'managedLocalOps.harness.suspensionAlerts': 'Alertas de suspensão',
  'managedLocalOps.storage.workspacesSize': 'Espaços de trabalho',
  'managedLocalOps.storage.backupsSize': 'Backups H2',
  'managedLocalOps.storage.runtimeSize': 'Estado do runtime',
  'managedLocalOps.storage.lastBackup': 'Último backup H2',
  'managedLocalOps.storage.backupSummary': (v) => `${v?.['count'] ?? 0} salvos`,
  'managedLocalOps.workers.rss': 'RSS dos trabalhadores',
  'managedLocalOps.workers.rssValue': (v) =>
    `${v?.['rss'] ?? ''} (amostrado ${v?.['sampled'] ?? 0})`,
  'managedLocalOps.java.jvmHeap': 'Heap da JVM',
  'managedLocalOps.java.jvmMeta': (v) =>
    `${v?.['threads'] ?? 0} threads · GC ${v?.['gcCount'] ?? 0} (${v?.['gcTimeMs'] ?? 0} ms)`,
  'managedLocalOps.java.dbPool': 'Piscina de conexão com o banco de dados',
  'managedLocalOps.java.dbPoolValue': (v) =>
    `${v?.['active'] ?? 0} ativos · ${v?.['idle'] ?? 0} inativos / ${v?.['max'] ?? 0} máximo`,
  'managedLocalOps.java.dbPoolAlerts':
    'Pressão na piscina de conexão com o banco de dados',
  'managedLocalOps.workload.title': 'Carga do plano de controle',
  'managedLocalOps.workload.sessions': 'Sessões ativas',
  'managedLocalOps.workload.sessionsValue': (v) =>
    `${v?.['active'] ?? 0} ativo · ${v?.['placed'] ?? 0} no Harness`,
  'managedLocalOps.workload.turns': 'Turnos ativos',
  'managedLocalOps.workload.turnsValue': (v) =>
    `${v?.['active'] ?? 0} ativo · ${v?.['parked'] ?? 0} estacionado`,
  'managedLocalOps.workload.pendingActions': 'Ações pendentes',
  'managedLocalOps.workload.claimQueue': 'Fila de reivindicação',
  'managedLocalOps.workload.claimQueueEmpty': '0 aguardando',
  'managedLocalOps.workload.claimQueueWaiting': (v) =>
    `${v?.['count'] ?? 0} aguardando (mais antigo ${v?.['seconds'] ?? 0}s)`,
  'managedLocalOps.workload.recoveryBlocked': (v) =>
    `Recuperação bloqueada: ${v?.['turns'] ?? 0} turno(s), ${v?.['heads'] ?? 0} cabeça(s) de sessão`,
  'managedLocalOps.workload.claimBacklogAlert': (v) =>
    `Fila de reivindicações atrasada: ${v?.['count'] ?? 0} aguardando (mais antigo ${v?.['seconds'] ?? 0} s)`,
  'managedLocalOps.workload.unavailable':
    'Consulta SQL de carga de trabalho do plano de controle falhou (métricas de JVM e pool de DB ainda ativas)',
  'managedLocalOps.pauseRefresh': 'Pausar atualização',
  'managedLocalOps.resumeRefresh': 'Retomar atualização',
  'managedLocalOps.copyDiagnostics': 'Copiar diagnósticos',
  'managedLocalOps.copiedDiagnostics': 'Copiado',
  'managedLocalOps.issues.title': 'Problemas',
  'managedLocalOps.issues.severity.error': 'Erro',
  'managedLocalOps.issues.severity.warning': 'Aviso',
  'managedLocalOps.worker.title': 'Trabalhador pessoal nesta máquina',
  'managedLocalOps.worker.gatewayOffline': 'Gateway offline',
  'managedLocalOps.worker.connecting': 'Conectando ao gateway',
  'managedLocalOps.worker.reconnecting': 'Reconectando ao gateway',
  'managedLocalOps.worker.gatewayOnline': 'Gateway online',
  'managedLocalOps.worker.gatewayUnverified':
    'Conexão com o gateway não verificada',
  'managedLocalOps.worker.sharingNotice':
    'Escritas locais e remotas concorrentes em diretórios compartilhados não são isoladas. Use worktrees separadas.',
  'managedLocalOps.worker.invalidPairing':
    'Entrada de pareamento inválida. Use uma origem HTTPS (somente HTTP em loopback). Verifique se os diretórios existem e exclua o diretório raiz e os dados privados.',
  'managedLocalOps.worker.pairFailed':
    'Pareamento falhou. Atualize para verificar o status, verifique o acesso ao gateway e as permissões de diretório e tente novamente com um token novo, se ainda não estiver pareado.',
  'managedLocalOps.worker.requestFailed':
    'Solicitação falhou. Verifique o serviço local e atualize o status.',
  'managedLocalOps.worker.tokenRequired':
    'Insira um token de inscrição de uso único.',
  'managedLocalOps.worker.rootsInvalid':
    'Insira de 1 a 32 diretórios, um caminho absoluto por linha.',
  'managedLocalOps.worker.processRunning': 'Processo em execução',
  'managedLocalOps.worker.processStopped': 'Processo parado',
  'managedLocalOps.worker.autoStartOn': 'Iniciar automaticamente em',
  'managedLocalOps.worker.autoStartOff': 'Desativar início automático',
  'managedLocalOps.worker.exitedHint':
    'Processo saiu. Selecione Iniciar para retomar manualmente.',
  'managedLocalOps.worker.allowedRoots': 'Diretórios de leitura/escrita',
  'managedLocalOps.worker.shell': 'Concha',
  'managedLocalOps.worker.shellAllowed': 'permitido',
  'managedLocalOps.worker.shellDenied': 'negado',
  'managedLocalOps.worker.lifecycleNote':
    'O início habilita o auto-início; o fim desabilita-o. A desconexão remove as credenciais locais, não o registro remoto. Emparelhar novamente exige um token novo.',
  'managedLocalOps.worker.start': 'Iniciar',
  'managedLocalOps.worker.stop': 'Parar',
  'managedLocalOps.worker.disconnect': 'Desconectar localmente',
  'managedLocalOps.worker.disconnectConfirm':
    'Parar o processo e remover as credenciais locais? O registro remoto permanecerá.',
  'managedLocalOps.worker.pairAgain': 'Emparelhar novamente',
  'managedLocalOps.worker.pairAgainConfirm':
    'Parar e excluir as credenciais locais antes de inserir um token novo? Isso não pode ser desfeito. O registro remoto permanecerá.',
  'managedLocalOps.worker.pairSummary':
    'Emparelhar esta máquina (não inicia o Worker)',
  'managedLocalOps.worker.pairNotice':
    'Apareie apenas com um gateway confiável. Tarefas remotas podem ler e escrever os diretórios concedidos. Comandos de shell são executados como seu usuário local e podem acessar arquivos fora desses diretórios.',
  'managedLocalOps.worker.gatewayUrl': 'URL do gateway',
  'managedLocalOps.worker.enrollmentToken': 'Token de inscrição de uso único',
  'managedLocalOps.worker.allowedDirs':
    'Diretórios permitidos (um caminho absoluto por linha)',
  'managedLocalOps.worker.allowedDirsHint':
    'Até 32 diretórios de projetos existentes. Exclua o diretório home inteiro, .qwen e os dados de serviços locais.',
  'managedLocalOps.worker.allowShell': 'Permitir comandos de shell',
  'managedLocalOps.worker.pair': 'Aparear',
  'monitor.title': 'Monitor ao vivo',
  'monitor.summary.active': (v) => `Ativas: ${num(v, 'count')}`,
  'monitor.summary.attention': (v) => `${num(v, 'count')} atenção`,
  'monitor.summary.error': (v) =>
    num(v, 'count') === 1 ? '1 erro' : `${num(v, 'count')} erros`,
  'monitor.summary.running': (v) => `${num(v, 'count')} em execução`,
  'monitor.view.background': 'Com tarefas de segundo plano',
  'monitor.view.active': 'Todos ativos',
  'monitor.view.attention': 'Atenção & erros',
  'monitor.view.workspace': 'Por espaço de trabalho',
  'monitor.view.lineage': 'Pai / filho',
  'monitor.showIdle': 'Mostrar inativo',
  'monitor.hideIdle': 'Somente ativos',
  'monitor.status.needsApproval': 'Precisa de aprovação',
  'monitor.status.askUserQuestion': 'Precisa de resposta',
  'monitor.status.error': 'Erro',
  'monitor.status.running': 'Em execução',
  'monitor.status.background': 'Segundo plano',
  'monitor.status.idle': 'Inativo',
  'monitor.card.current': 'Atual',
  'monitor.card.standalone': 'Autônomo',
  'monitor.card.queued': (v) => `${num(v, 'count')} na fila`,
  'monitor.card.parent': (v) => `Pai: ${str(v, 'name')}`,
  'monitor.card.children': (v) =>
    num(v, 'count') === 1 ? '1 subsessão' : `${num(v, 'count')} subsessões`,
  'monitor.card.open': 'Abrir',
  'monitor.card.stop': 'Parar',
  'monitor.card.stopAction': (v) => `Parar ${str(v, 'name')}`,
  'monitor.card.stopping': 'Parando…',
  'monitor.card.stopFailed': 'Falha ao parar a rodada.',
  'monitor.card.lineage': 'Linhagem',
  'monitor.card.selectForSplit': (v) =>
    `Selecionar ${str(v, 'name')} para visualização dividida`,
  'monitor.card.prCiFailing': (v) =>
    num(v, 'count') > 0 ? `Falha no CI (${num(v, 'count')})` : 'Falha no CI',
  'monitor.card.prCiPending': (v) =>
    num(v, 'count') > 0
      ? `Aguardando CI (${num(v, 'count')})`
      : 'Aguardando CI',
  'monitor.card.prConflict': 'Conflito',
  'monitor.card.prChangesRequested': 'Alterações solicitadas',
  'monitor.card.prApproved': 'Aprovado',
  'monitor.card.prThreads': (v) =>
    num(v, 'count') === 1 ? '1 fio' : `${num(v, 'count')} fios`,
  'monitor.split.selectedCount': (v) =>
    `${num(v, 'count')}/${num(v, 'max')} selecionado`,
  'monitor.split.openSelected': (v) => `Abrir na divisão (${num(v, 'count')})`,
  'monitor.split.openTop': (v) => `Dividir para cima ${num(v, 'count')}`,
  'monitor.split.clearSelection': 'Limpar seleção',
  'monitor.split.limitHint': (v) => `Até ${num(v, 'max')} painéis`,
  'monitor.lineage.focusNotice': (v) => `Família focada: ${str(v, 'name')}`,
  'monitor.lineage.clearFocus': 'Mostrar todas as famílias',
  'monitor.lineage.independent': 'Sessões independentes',
  'monitor.lineage.parentMissing': (v) => `Pai ${str(v, 'id')}`,
  'monitor.lineage.clusterSummary': (v) =>
    `Ativas: ${num(v, 'active')} · Com atenção: ${num(v, 'attention')} · Total: ${num(v, 'total')}`,
  'monitor.workspace.groupCount': (v) =>
    num(v, 'attention') > 0
      ? `${num(v, 'total')} · ${num(v, 'attention')} com atenção`
      : `${num(v, 'total')}`,
  'monitor.empty.activeTitle': 'Nenhuma sessão ativa no momento',
  'monitor.empty.activeBody':
    'Sessões em execução, aguardando, com erro e em segundo plano aparecem aqui automaticamente por meio do estado em tempo real.',
  'monitor.empty.showIdleAction': 'Exibir sessões ociosas recentes',
  'monitor.empty.attentionTitle': 'Nenhuma sessão precisa de atenção',
  'monitor.empty.attentionBody':
    'Todas as sessões monitoradas estão executando sem problemas, sem aprovações pendentes, dúvidas ou falhas.',
  'monitor.empty.filteredTitle': 'Nenhuma sessão correspondente',
  'monitor.empty.filteredBody': 'Tente ajustar ou limpar seu filtro.',
  'monitor.loadError': 'Falha ao carregar as sessões.',
  'subSessionFleet.summary': (v) =>
    `${num(v, 'completed')}/${num(v, 'total')} concluídos`,
  'subSessionFleet.progressLabel': (v) =>
    `Progresso da frota de subsessões: ${num(v, 'completed')} concluído, ${num(v, 'running')} em execução, ${num(v, 'waiting')} aguardando, ${num(v, 'failed')} falhado, de um total de ${num(v, 'total')}`,
  'subSessionFleet.count.completed': (v) => `${num(v, 'count')} concluído`,
  'subSessionFleet.count.running': (v) => `${num(v, 'count')} em execução`,
  'subSessionFleet.count.waiting': (v) => `${num(v, 'count')} aguardando`,
  'subSessionFleet.count.failed': (v) => `${num(v, 'count')} falhou`,
  'subSessionFleet.filter.all': 'Todos',
  'subSessionFleet.filter.running': 'Em execução',
  'subSessionFleet.filter.waiting': 'Aguardando',
  'subSessionFleet.filter.issues': 'Problemas',
  'subSessionFleet.filter.failed': 'Falhou',
  'subSessionFleet.filter.completed': 'Concluído',
  'subSessionFleet.filterEmpty':
    'Nenhuma sub-sessão corresponde a este status.',
  'subSessionFleet.filterReset': 'Mostrar todas',
  'subSessionFleet.stopAction': (v) => `Parar ${str(v, 'name')}`,
  'subSessionFleet.stopShort': 'Parar',
  'subSessionFleet.stopping': 'Parando…',
  'subSessionFleet.stopFailed': 'Falha ao parar a sub-sessão.',
  'subSessionFleet.chip.title': (v) =>
    `Frota de sub-sessões (${num(v, 'completed')}/${num(v, 'total')})`,
  'subSessionFleet.openPanel': 'Painel da frota',
  'subSessionFleet.ack': 'Confirmar',
  'subSessionFleet.ackAll': 'Confirmar todos os problemas',
  'subSessionFleet.history': 'Problemas confirmados',
  'subSessionFleet.unknown': 'Status desconhecido',
  'subSessionFleet.reconnecting': 'Reconectando',
  'subSessionFleet.chip.running': (v) =>
    num(v, 'running') === 1
      ? `1 sub-sessão (${num(v, 'completed')}/${num(v, 'total')})`
      : `${num(v, 'running')} sub-sessões (${num(v, 'completed')}/${num(v, 'total')})`,
  'subSessionFleet.chip.runningFailed': (v) =>
    num(v, 'running') === 1
      ? `1 sub-sessão · ${num(v, 'failed')} falhou (${num(v, 'completed')}/${num(v, 'total')})`
      : `${num(v, 'running')} sub-sessões · ${num(v, 'failed')} falhou (${num(v, 'completed')}/${num(v, 'total')})`,
  'subSessionFleet.chip.waiting': (v) =>
    num(v, 'waiting') === 1
      ? `1 sub-sessão aguardando (${num(v, 'completed')}/${num(v, 'total')})`
      : `${num(v, 'waiting')} sub-sessões aguardando (${num(v, 'completed')}/${num(v, 'total')})`,
  'subSessionFleet.chip.failed': (v) =>
    num(v, 'failed') === 1
      ? `1 sub-sessão falhou (${num(v, 'completed')}/${num(v, 'total')})`
      : `${num(v, 'failed')} subsessões falharam (${num(v, 'completed')}/${num(v, 'total')})`,
  'subSessionFleet.chip.remoteWaiting': (v) =>
    num(v, 'count') === 1
      ? '1 execução aguardando'
      : `${num(v, 'count')} execuções aguardando`,
  'daemon.worktree.gitLockPathInDaemonLog': (v) =>
    `${v?.['lockPath'] ?? 'travamento do índice'} (caminho completo no log do daemon)`,
  'daemon.worktree.gitLockedLive': (v) =>
    `Outra operação git está travando ${v?.['lockPath'] ?? '.git/index.lock'} agora. Aguarde terminar e tente novamente.`,
  'daemon.worktree.gitLockedStale': (v) =>
    `Um travamento git (${v?.['lockPath'] ?? 'Arquivo de bloqueio .git/index.lock'}) parece estar obsoleto e está bloqueando a criação do espaço de trabalho. Verifique se nenhum processo git ou outra ferramenta está usando-o, remova o arquivo de travamento e tente novamente.`,
  'daemon.worktree.gitLockedStaleWithAge': (v) =>
    `Um bloqueio do git (${v?.['lockPath'] ?? 'Arquivo de bloqueio .git/index.lock'}, ${v?.['age'] ?? ''} antigo) parece estar desatualizado e está impedindo a criação do espaço de trabalho. Verifique se nenhum processo do git ou outra ferramenta está usando-o, remova o arquivo de bloqueio e tente novamente.`,
  'daemon.worktree.restoreCheckoutMissing':
    'O espaço de trabalho desta sessão não existe mais. Arquivar ou excluir a sessão, ou reconstruir o espaço de trabalho e tentar novamente.',
  'daemon.worktree.restoreSidecarMissing':
    'Os metadados do espaço de trabalho desta sessão referenciam um espaço de trabalho que não existe mais. Arquivar ou excluir a sessão, ou abri-la a partir do espaço de trabalho original.',
  'daemon.worktree.restoreSidecarForeignWorkspace':
    'O espaço de trabalho desta sessão pertence a outro espaço de trabalho. Arquivar ou excluir a sessão, ou abri-la a partir do espaço de trabalho original.',
  'daemon.worktree.restoreInvalid':
    'O estado do espaço de trabalho desta sessão é inválido. Arquivar ou excluir a sessão, ou reconstruir o espaço de trabalho e tentar novamente.',
  'scheduledTasks.templates.label': 'Começar a partir de um modelo',
  'scheduledTasks.templates.hint':
    'Preencha a descrição e o agendamento — edite livremente antes de criar.',
  'scheduledTasks.templates.dailyPrPatrol.title': 'Patrulha diária de PRs',
  'scheduledTasks.templates.dailyPrPatrol.summary':
    'Todos os dias 09:00 · Falhas de CI, comentários em PRs e conflitos',
  'scheduledTasks.templates.dailyPrPatrol.name': 'Patrulha diária de PRs',
  'scheduledTasks.templates.dailyPrPatrol.prompt':
    'Inspecione pull requests abertos neste repositório. Resuma verificações de CI falhas, threads de revisão sem resolução e conflitos de merge ordenados por urgência, com próximos passos concretos para cada PR.',
  'scheduledTasks.templates.dependencyAudit.title':
    'Auditoria de segurança de dependências',
  'scheduledTasks.templates.dependencyAudit.summary':
    'Segundas-feiras 09:30 · Avisos, pacotes desatualizados e arquivo de travas',
  'scheduledTasks.templates.dependencyAudit.name':
    'Auditoria de segurança de dependências',
  'scheduledTasks.templates.dependencyAudit.prompt':
    'Audite as dependências do projeto em busca de avisos de segurança conhecidos, pacotes desatualizados de alto risco e divergências no arquivo de travas. Gere uma lista priorizada de atualizações com notas sobre mudanças incompatíveis.',
  'scheduledTasks.templates.docsDrift.title':
    'Verificação de derivação de documentos',
  'scheduledTasks.templates.docsDrift.summary':
    'Terças-feiras 10:00 · Compare alterações recentes de código com a documentação',
  'scheduledTasks.templates.docsDrift.name':
    'Verificação de derivação de documentos',
  'scheduledTasks.templates.docsDrift.prompt':
    'Compare os commits mesclados nos últimos 7 dias com o README, a documentação de configuração e a documentação de design. Liste instruções obsoletas, flags ausentes e os arquivos exatos que precisam de atualização.',
  'scheduledTasks.templates.weeklySummary.title': 'Resumo semanal de progresso',
  'scheduledTasks.templates.weeklySummary.summary':
    'Sextas-feiras 17:00 · Trabalho mesclado, bloqueios e próxima semana',
  'scheduledTasks.templates.weeklySummary.name': 'Resumo semanal de progresso',
  'scheduledTasks.templates.weeklySummary.prompt':
    'Resuma os pull requests mesclados nesta semana, os marcos principais de engenharia, os riscos ou bloqueios abertos e as prioridades propostas para a próxima semana em um resumo de status conciso.',
  'scheduledTasks.webhook.action': 'Conector',
  'scheduledTasks.webhook.badgeEnabled': 'Conector ativado',
  'scheduledTasks.webhook.badgePaused': 'Conector pausado',
  'scheduledTasks.webhook.dialogTitle': 'Disparar conector externo',
  'scheduledTasks.webhook.dialogSubtitle':
    'Dispare esta tarefa a partir de sistemas externos com credenciais por tarefa e filtragem de carga.',
  'scheduledTasks.webhook.tabConfig': 'Configuração',
  'scheduledTasks.webhook.tabDeliveries': 'Entregas',
  'scheduledTasks.webhook.tabDeliveriesCount': (v) =>
    `Entregas (${v?.['count'] ?? 0})`,
  'scheduledTasks.webhook.loading': 'Configurando configuração de webhook…',
  'scheduledTasks.webhook.enableLabel': 'Ativar gatilho de webhook',
  'scheduledTasks.webhook.enableHint':
    'Aceitar solicitações HTTP POST externas autenticadas sem expor o token do operador do daemon.',
  'scheduledTasks.webhook.unboundWarning':
    'Esta tarefa ainda não possui sessão vinculada. Salve ou vincule uma sessão dedicada antes que os gatilhos externos possam executar as tarefas.',
  'scheduledTasks.webhook.oneShotWarning':
    'Tarefas de disparo único não podem usar gatilhos de webhook. Converta esta tarefa em recorrente primeiro.',
  'scheduledTasks.webhook.endpointLabel': 'URL do gatilho',
  'scheduledTasks.webhook.copyUrl': 'Copiar URL',
  'scheduledTasks.webhook.copied': 'Copiado',
  'scheduledTasks.webhook.copyFailed': 'Copiar falhou',
  'scheduledTasks.webhook.authModeLabel': 'Autenticação',
  'scheduledTasks.webhook.authMode.bearer':
    'Token Bearer (Authorization: Bearer ou X-Qwen-Webhook-Secret)',
  'scheduledTasks.webhook.authMode.hmac_sha256':
    'Assinatura HMAC-SHA256 (X-Qwen-Signature-256 / X-Hub-Signature-256)',
  'scheduledTasks.webhook.secretLabel': 'Segredo do webhook',
  'scheduledTasks.webhook.secretNotCreated':
    'Um segredo de alta entropia será gerado quando você salvar.',
  'scheduledTasks.webhook.secretOnceBanner':
    'Copie este segredo agora — ele não será mostrado novamente.',
  'scheduledTasks.webhook.copySecret': 'Copiar segredo',
  'scheduledTasks.webhook.copyCurl': 'Exemplo de cURL',
  'scheduledTasks.webhook.rotateSecret': 'Rotacionar segredo',
  'scheduledTasks.webhook.rotateConfirm':
    'Rotacionar agora? Os chamadores existentes falharão até serem atualizados.',
  'scheduledTasks.webhook.confirmRotate': 'Confirmar rotação',
  'scheduledTasks.webhook.rotating': 'Rotacionando…',
  'scheduledTasks.webhook.filterSection': 'Filtro de eventos e carga útil',
  'scheduledTasks.webhook.eventTypesLabel':
    'Tipos de evento permitidos (opcional)',
  'scheduledTasks.webhook.eventTypesPlaceholder':
    'ex.: pull_request, push, workflow_run',
  'scheduledTasks.webhook.eventTypesHint':
    'Nomes de eventos separados por vírgula, comparados com X-Qwen-Event, X-GitHub-Event ou body.event. Deixe vazio para aceitar todos os eventos.',
  'scheduledTasks.webhook.filterModeLabel': 'Condições de carga',
  'scheduledTasks.webhook.filterMode.all': 'Todas as condições (E)',
  'scheduledTasks.webhook.filterMode.any': 'Qualquer condição (OU)',
  'scheduledTasks.webhook.addCondition': 'Adicionar condição',
  'scheduledTasks.webhook.removeCondition': 'Remover condição',
  'scheduledTasks.webhook.conditionPathPlaceholder':
    'Caminho do campo (ex.: pull_request.base.ref)',
  'scheduledTasks.webhook.conditionValuePlaceholder': 'Valor esperado',
  'scheduledTasks.webhook.conditionInPlaceholder':
    'Valores separados por vírgula (ex.: aberto, reaberto)',
  'scheduledTasks.webhook.op.equals': 'igual',
  'scheduledTasks.webhook.op.not_equals': 'não igual',
  'scheduledTasks.webhook.op.contains': 'contém',
  'scheduledTasks.webhook.op.starts_with': 'começa com',
  'scheduledTasks.webhook.op.ends_with': 'termina com',
  'scheduledTasks.webhook.op.exists': 'existe',
  'scheduledTasks.webhook.op.not_exists': 'não existe',
  'scheduledTasks.webhook.op.in': 'na lista',
  'scheduledTasks.webhook.remove': 'Remover webhook',
  'scheduledTasks.webhook.removeConfirm':
    'Excluir este gatilho de webhook e seu histórico de entregas?',
  'scheduledTasks.webhook.confirmRemove': 'Confirmar remoção',
  'scheduledTasks.webhook.removing': 'Removendo…',
  'scheduledTasks.webhook.save': 'Salvar webhook',
  'scheduledTasks.webhook.saving': 'Salvando…',
  'scheduledTasks.webhook.deliveriesRefresh': 'Atualizar',
  'scheduledTasks.webhook.deliveriesLoading': 'Carregando entregas…',
  'scheduledTasks.webhook.deliveriesEmpty':
    'Nenhuma entrega registrada via webhook ainda.',
  'scheduledTasks.webhook.deliveriesHint':
    'Exibe até 50 entregas recentes autenticadas com cabeçalhos sensíveis e campos do payload ocultados.',
  'scheduledTasks.webhook.status.triggered': 'Acionado',
  'scheduledTasks.webhook.status.filtered': 'Filtrado',
  'scheduledTasks.webhook.status.rate_limited': 'Limite de taxa atingido',
  'scheduledTasks.webhook.status.concurrency_limited': 'Ocupado',
  'scheduledTasks.webhook.status.disabled': 'Desativado',
  'scheduledTasks.webhook.status.failed': 'Falhou',
  'scheduledTasks.webhook.eventUnspecified': 'evento genérico',
  'scheduledTasks.webhook.showPayload': 'Prévia do conteúdo',
  'scheduledTasks.webhook.hidePayload': 'Ocultar prévia',
  'scheduledTasks.webhook.openSession': 'Abrir sessão',
  'scheduledTasks.webhook.error.loadFailed':
    'Falha ao carregar a configuração do webhook.',
  'scheduledTasks.webhook.retryLoad': 'Tentar novamente',
  'scheduledTasks.webhook.error.saveFailed':
    'Falha ao salvar a configuração do webhook.',
  'scheduledTasks.webhook.error.rotateFailed':
    'Falha ao rotacionar o segredo do webhook.',
  'scheduledTasks.webhook.error.deleteFailed':
    'Falha ao remover a configuração do webhook.',
  'scheduledTasks.webhook.error.deliveriesFailed':
    'Falha ao carregar as entregas do webhook.',
  'scheduledTasks.webhook.error.emptyPath':
    'Todas as condições de payload exigem um caminho de campo.',
  'runningCommands.live.running': 'Em execução',
  'runningCommands.live.waiting': 'Esperando',
  'runningCommands.live.remaining': (v) => `${v?.time} restantes`,
  'environment.tasksCountRunningAria': (v) =>
    `${v?.['running'] ?? 0} em execução de ${v?.['total'] ?? 0} no total`,
  'environment.tasksCountTotalAria': (v) => `${v?.['total'] ?? 0} no total`,
  'environment.tasksSettledGroup': (v) => `Concluído (${v?.['count'] ?? 0})`,
  'environment.taskMeta.exitCode': (v) => `sair ${v?.['code'] ?? 0}`,
  'environment.taskMeta.events': (v) =>
    Number(v?.['count'] ?? 0) === 1
      ? '1 evento'
      : `${v?.['count'] ?? 0} eventos`,
  'environment.taskMeta.dropped': (v) => `${v?.['count'] ?? 0} abandonado`,
  'environment.taskMeta.tools': (v) =>
    Number(v?.['count'] ?? 0) === 1
      ? '1 ferramenta'
      : `${v?.['count'] ?? 0} ferramentas`,
  'tasks.action.stopping': 'Parando…',
  'tasks.detail.signal': 'Sinal',
  'tasks.obs.processState': 'Estado do processo',
  'tasks.obs.state.R': 'Executando (R)',
  'tasks.obs.state.S': 'Dormindo (S)',
  'tasks.obs.state.D': 'Espera de E/S de disco (D)',
  'tasks.obs.state.T': 'Pausado (T)',
  'tasks.obs.state.Z': 'Zumbi (Z)',
  'tasks.obs.cpuTime': 'Tempo de CPU',
  'tasks.obs.cpuActive': (v) => `Ativo (+${v?.['delta'] ?? ''})`,
  'tasks.obs.cpuIdle': 'Inativo',
  'tasks.obs.childProcesses': 'Processos filhos',
  'tasks.obs.childProcessesOf': (v) =>
    `Processos filhos (${v?.['shown'] ?? 0} de ${v?.['total'] ?? 0})`,
  'tasks.obs.quietFor': (v) => `Sem saída para ${v?.['duration'] ?? ''}`,
  'tasks.obs.quietWarning':
    'Sem nova saída por um tempo — verifique o estado do processo e a atividade da CPU acima.',
  'tasks.obs.redirectedNotice': (v) =>
    `Este comando contém um redirecionamento de stdout para ${v?.['target'] ?? ''}; a saída capturada aqui pode estar vazia porque a saída está indo para lá.`,
  'tasks.obs.followOn': 'Seguir automaticamente',
  'tasks.obs.followPaused': 'Seguimento pausado',
  'tasks.obs.filterPlaceholder': 'Filtrar saída…',
  'tasks.obs.filterClear': 'Limpar filtro',
  'tasks.obs.filterMatches': (v) =>
    `Linhas ${v?.['matched'] ?? 0}/${v?.['total'] ?? 0}`,
  'tasks.obs.filterEmpty': 'Nenhuma linha corresponde ao filtro atual.',
  'tasks.obs.loadMoreTail': 'Carregar 64 KB',
  'tasks.obs.loadingMoreTail': 'Carregando…',
  'tasks.obs.downloadLog': 'Baixar log',
  'tasks.obs.stoppingNotice':
    'Sinal de parada enviado — aguardando o processo sair…',
  'tasks.obs.monitorQuota': 'Cota de eventos',
  'tasks.obs.monitorQuotaValue': (v) =>
    `${v?.['count'] ?? 0} / ${v?.['max'] ?? 0}`,
  'tasks.obs.monitorIdleCountdown': 'Timeout de inatividade',
  'tasks.obs.monitorIdleRemaining': (v) =>
    `${v?.['remaining'] ?? ''} restantes`,
  'tasks.obs.monitorIdleExpiring': 'Vencendo…',
  'tasks.obs.monitorSinceLastEvent': 'Desde o último evento',
  'tasks.obs.monitorEventsTitle': 'Eventos recentes',
  'tasks.obs.monitorEventsCount': (v) => `${v?.['count'] ?? 0} armazenados`,
  'tasks.obs.monitorEventsFilterMatches': (v) =>
    `${v?.['matched'] ?? 0}/${v?.['total'] ?? 0} eventos`,
  'tasks.obs.monitorEventsFilterPlaceholder': 'Filtrar eventos…',
  'tasks.obs.monitorEventsEmpty': 'Nenhum evento emitido ainda.',
  'tasks.obs.monitorEventsUnsupported':
    'Esta versão do daemon não expõe o buffer de eventos. Atualize o daemon para inspecionar os eventos recentes do monitor.',
  'tasks.obs.monitorEventsMcp':
    'O conteúdo dos eventos não é mostrado aqui. O agente os lê com a ferramenta mcp_events.',
  'tasks.obs.monitorEventsLoadFailed':
    'Não foi possível carregar os eventos recentes do monitor.',
  'tasks.obs.monitorCopyEvents': 'Copiar eventos',
  'tasks.obs.monitorEventsCopied': 'Copiado',
  'tasks.obs.monitorEventsFilterEmpty':
    'Nenhum evento corresponde ao filtro atual.',
  'newSessionPolicy.hint.model.workspace': 'Padrão do espaço de trabalho',
  'newSessionPolicy.hint.model.user': 'Padrão do usuário',
  'newSessionPolicy.hint.model.lastUsed': 'Model usado anteriormente',
  'newSessionPolicy.hint.model.inherit': 'Da sessão ativa',
  'newSessionPolicy.hint.model.unavailableFallback':
    'Model fixado indisponível · usando o padrão',
  'newSessionPolicy.hint.effort.value': (v) =>
    `Esforço: ${v?.['effort'] ?? ''}`,
  'newSessionPolicy.hint.effort.workspace': (v) =>
    `Esforço do espaço de trabalho: ${v?.['effort'] ?? ''}`,
  'newSessionPolicy.hint.effort.user': (v) =>
    `Esforço do usuário: ${v?.['effort'] ?? ''}`,
  'newSessionPolicy.hint.effort.lastUsed': (v) =>
    `Esforço usado anteriormente: ${v?.['effort'] ?? ''}`,
  'newSessionPolicy.hint.effort.inherit': (v) =>
    `Esforço herdado: ${v?.['effort'] ?? ''}`,
  'newSessionPolicy.hint.effort.mode.lowest': 'Menor',
  'newSessionPolicy.hint.effort.mode.balanced': 'Equilibrado',
  'newSessionPolicy.hint.effort.mode.highest': 'Maior',
  'portable.export': 'Exportar sessão',
  'portable.import': 'Importar sessões',
  'portable.unavailable':
    'O espaço de trabalho ou o serviço mudou. Reabra este diálogo para selecioná-lo novamente.',
  'portable.exportHint':
    'O arquivo ZIP contém apenas o histórico da conversa. Importe-o em outro espaço de trabalho para retomar a sessão.',
  'portable.importHint':
    'Os IDs de sessão são preservados por padrão. Para JSONL nativo, mantenha o nome de arquivo original <UUID>.jsonl.',
  'portable.download': 'Baixar ZIP',
  'portable.downloaded': 'Histórico exportado',
  'portable.workspace': 'Espaço de destino',
  'portable.choose': 'Escolha ou solte arquivos ZIP ou JSONL',
  'portable.regenerate': 'Gerar novos IDs de sessão',
  'portable.remove': 'Remover',
  'portable.reselect': 'Selecione o arquivo original para tentar novamente',
  'portable.open': 'Abrir sessão',
  'portable.check': 'Verificar status',
  'portable.retry': 'Tentar novamente',
  'portable.replace': 'Escolher um arquivo de substituição',
  'portable.pending': 'Importando…',
  'portable.succeeded': 'Importado',
  'portable.failed': 'Falhou',
  'portable.excluded': 'Arquivo não incluído',
  'portable.exportFilesHint':
    'O histórico da conversa está sempre no ZIP. Você também pode incluir arquivos salvos nesta sessão aos quais você tem permissão de leitura.',
  'portable.exportFiles': 'Inclui arquivos de sessão',
  'portable.importFiles': 'Importar arquivos de sessão',
  'portable.historyOnly': 'Apenas histórico',
  'portable.historyAndFiles': 'Histórico e arquivos',
  'portable.originalPaths':
    'Mantenha os caminhos do espaço de trabalho. Pare se um arquivo já existir.',
  'portable.copyPath':
    'Copie os arquivos do espaço de trabalho para imports/<novo ID de sessão>/',
  'portable.noFiles': 'Nenhum arquivo no ZIP',
  'portable.incomplete':
    'Lista de arquivos incompleta. O ZIP contém apenas o histórico da conversa.',
  'portable.included': 'Arquivos no ZIP',
  'portable.restored': 'Arquivos restaurados',
  'portable.skipped': 'Arquivo não importado',
  'portable.missing': 'Arquivo ausente',
  'portable.denied': 'Acesso negado',
  'portable.unsupported': 'Arquivo indisponível',
  'portable.too_large': 'Arquivo muito grande',
  'portable.reference': 'Apenas referência',
  'portable.changed': 'Arquivo alterado e não foi incluído',
  'portable.transfer': 'Mover para outra instância',
  'portable.includeFiles': 'Incluir arquivos de sessão',
  'portable.fileWaiting': 'Aguardando confirmação',
  'portable.fileUnverified': 'Destino não verificado',
  'portable.instance': 'Instância de destino',
  'portable.confirmMove': 'Confirmar movimento',
  'portable.retryMove': 'Tentar movimento novamente',
  'portable.moving': 'Movendo sessão…',
  'portable.noLinks':
    'Nenhuma instância autorizada. Configure um link de transferência de sessão no daemon de origem.',
  'portable.noTargets': 'Nenhum espaço de trabalho disponível nesta instância.',
  'portable.moveHistory':
    'Apenas o histórico será movido. Os arquivos permanecem aqui. A sessão de origem é removida após a verificação.',
  'portable.moveFiles':
    'Após a verificação, a sessão de origem é removida. Arquivos compartilhados e arquivos com propriedade incerta permanecem aqui.',
  'portable.awaiting_confirmation':
    'Aguardando confirmação do destino. Verifique o status antes de tentar novamente.',
  'portable.cleanup_pending':
    'O destino possui uma cópia verificada. Reexecute o movimento para concluir a limpeza nesta instância.',
  'portable.source_changed':
    'A origem mudou. A limpeza foi interrompida. Verifique as duas cópias.',
  'portable.target_changed':
    'O destino mudou. A limpeza foi interrompida. Verifique as duas cópias.',
  'portable.completed': 'Sessão movida',
  'portable.moveFailed': 'O destino não aceitou a sessão.',
  'portable.moveBusy':
    'Uma movimentação está em andamento. Após uma reinicialização, aguarde até 60 segundos e tente novamente.',
  'portable.moveUnknown':
    'O resultado é desconhecido. Verifique o status antes de tentar novamente.',
  'portable.mismatch':
    'A resposta não corresponde a esta movimentação. Verifique as duas instâncias.',
  'portable.retained': 'Mantido na origem',
  'portable.released': 'Libertado na origem',
  'portable.filePending': 'Limpeza da fonte pendente',
  'portable.ownership_unverified':
    'A propriedade exclusiva não pôde ser verificada',
  'portable.file_changed': 'Arquivo alterado',
  'portable.cleanup_unconfirmed': 'Limpeza não pôde ser confirmada',
  'portable.recovery_bundle_unavailable': 'Arquivo de recuperação indisponível',
  'portable.restoredFile': 'Restaurado no destino',
  'portable.stopTracking': 'Parar de rastrear',
  'portable.stopHint':
    'Isso apenas limpa o lembrete nesta aba. Não cancela a movimentação.',
  'portable.moveNotFound':
    'Nenhum registro desse movimento. Verifique as duas instâncias antes de iniciar um novo movimento.',
  'portable.moveTo': 'Mover para',
  'portable.selectInstance': 'Escolha uma instância',
  'portable.selectWorkspace': 'Escolha um espaço de trabalho',
  'portable.source': 'Origem',
  'workflow.goal.pause': 'Pausar',
  'workflow.goal.resume': 'Continuar execução',
  'workflow.goal.confirmContinue': 'Confirmar e continuar',
  'workflow.goal.pendingAction': 'Ação pendente',
  'workflow.goal.stageSummary': 'Resumo da etapa',
  'workflow.goal.stageDeliverables': 'Entregáveis da etapa',
  'workflow.goal.completedSummary': (v) =>
    `${v?.['completed'] ?? 0} etapa${Number(v?.['completed'] ?? 0) === 1 ? '' : 's'} concluída · ${v?.['deliverables'] ?? 0} entregável${Number(v?.['deliverables'] ?? 0) === 1 ? '' : 's'}`,
  'workflow.goal.openStages': 'Abrir progresso da etapa',
  'workflow.goal.confirmContinuePrompt': (v) =>
    v?.['pendingAction']
      ? `Confirmado: ${v['pendingAction']}. Continue para a próxima etapa.`
      : 'Confirmado. Continue executando a meta atual.',
  'workflow.goal.emptyNoStages':
    'As etapas aparecerão aqui assim que o agente dividir esta Meta.',
  'workflow.goal.inlineTitle': 'Progresso da etapa',
  'workflow.goal.collapse': 'Recolher etapas',
  'workflow.goal.expand': 'Expandir etapas',
  'workflow.goal.fullscreenGraph': 'Diagrama de fluxo em tela cheia',
  'workflow.goal.approvalBannerTitle': 'Confirmação necessária',
  'workflow.goal.tabOverview': 'Visão geral',
  'workflow.goal.tabLog': 'Registro',
  'workflow.goal.tabGraph': 'Gráfico',
  'workflow.goal.tabMembers': 'Membros',
  'workflow.goal.eyebrow': 'OBJETIVO',
  'workflow.goal.live': 'Ao vivo',
  'workflow.goal.showFull': 'Ver completo',
  'workflow.goal.showLess': 'Recolher',
  'workflow.goal.runningNow': 'Em execução',
  'workflow.goal.stagesHeading': 'Etapas',
  'workflow.goal.logSearchPlaceholder': 'Buscar log…',
  'workflow.goal.logEmpty': 'Nenhum registro de log correspondente.',
  'workflow.goal.logLatest': 'Mais recente',
  'workflow.goal.timelineFirst': 'Primeiro quadro',
  'workflow.goal.timelinePrev': 'Quadro anterior',
  'workflow.goal.timelinePlay': 'Reproduzir linha do tempo',
  'workflow.goal.timelinePause': 'Pausar linha do tempo',
  'workflow.goal.timelineNext': 'Próximo quadro',
  'workflow.goal.timelineJumpLive': 'Ir para ao vivo',
  'workflow.goal.legendCompleted': 'Concluído',
  'workflow.goal.legendActive': 'Ativo / Dependência',
  'workflow.goal.legendAttention': 'Aguardando / Atenção',
  'workflow.goal.membersWorking': 'TRABALHANDO',
  'workflow.goal.membersStandingBy': 'PRONTO PARA ATUAR',
  'team.openAction': 'Equipe aberta',
  'team.eyebrow': 'EQUIPE DE AGENTES',
  'team.tabOverview': 'Visão geral',
  'team.tabMembers': 'Membros',
  'team.refresh': 'Atualizar',
  'team.refreshing': 'Atualizando…',
  'team.state.live': 'Ao vivo',
  'team.state.persisted': 'Salvo',
  'team.state.ended': 'Terminado',
  'team.state.replaced': 'Substituído',
  'team.state.stale': 'Desatualizado',
  'team.staleDisconnected':
    'Conexão perdida — exibindo a última visão de equipe carregada. Será atualizado automaticamente ao reconectar.',
  'team.staleError':
    'Não foi possível atualizar o estado da equipe — exibindo a última visão carregada.',
  'team.endedNotice':
    'Esta equipe não está mais ativa. Exibindo a última visão conhecida, se disponível.',
  'team.replacedNotice':
    'Uma equipe mais nova foi criada com o mesmo nome. Abra o resultado da criação mais nova para acompanhar a nova equipe.',
  'team.notFound': 'Nenhum dado ativo encontrado para esta equipe.',
  'team.loading': 'Carregando equipe…',
  'team.lastUpdated': (v) => `Atualizado ${v?.['time'] ?? ''}`,
  'team.progressLabel': (v) =>
    `${v?.['completed'] ?? 0} de ${v?.['total'] ?? 0} tarefas concluídas`,
  'team.metricInProgress': (v) => `${v?.['count'] ?? 0} em andamento`,
  'team.metricPending': (v) => `${v?.['count'] ?? 0} pendentes`,
  'team.metricBlocked': (v) => `${v?.['count'] ?? 0} bloqueadas`,
  'team.metricVerified': (v) => `${v?.['count'] ?? 0} verificadas`,
  'team.metricSubmittedUnverified': (v) =>
    `${v?.['count'] ?? 0} enviadas (aguardando verificação)`,
  'team.metricVerificationFailed': (v) =>
    `${v?.['count'] ?? 0} verificação falhou`,
  'team.tasksHeading': 'Tarefas',
  'team.noTasks': 'Nenhuma tarefa foi criada para este time ainda.',
  'team.unassigned': 'Não atribuída',
  'team.taskStatus.pending': 'Pendente',
  'team.taskStatus.in_progress': 'Em andamento',
  'team.taskStatus.completed': 'Concluída',
  'team.submission.not_submitted': 'Não enviada',
  'team.submission.submitted': 'Enviada',
  'team.submission.rejected': 'Envio rejeitado',
  'team.verification.unverified': 'Não verificado',
  'team.verification.pending': 'Aguardando verificação',
  'team.verification.in_progress': 'Verificando',
  'team.verification.passed': 'Verificado',
  'team.verification.failed': 'Falha na verificação',
  'team.blockedBy': (v) => `Bloqueado por ${v?.['ids'] ?? ''}`,
  'team.blocks': (v) => `Bloqueia ${v?.['ids'] ?? ''}`,
  'team.membersHeading': 'Membros',
  'team.noMembers': 'Nenhum membro do time se juntou a este time ainda.',
  'team.roleLead': 'Líder',
  'team.roleTeammate': 'Colega',
  'team.badgeReadOnly': 'Somente leitura',
  'team.badgePlanMode': 'Modo plano',
  'team.memberStatus.running': 'Ativo',
  'team.memberStatus.idle': 'Inativo',
  'team.memberStatus.completed': 'Concluído',
  'team.memberStatus.failed': 'Falhou',
  'team.memberStatus.cancelled': 'Parado',
  'team.currentConversation': 'Conversa atual',
  'team.openConversation': 'Abrir conversa',
  'team.conversationUnavailable':
    'A conversa separada de membro não está disponível para este ambiente de execução.',
  'team.ownedTasks': (v) =>
    `${v?.['count'] ?? 0} ${Number(v?.['count'] ?? 0) === 1 ? 'tarefa' : 'tarefas'}`,
  'eventInbox.schedulerSettings.mode': 'Modo',
  'eventInbox.schedulerSettings.off': 'Desligado',
  'eventInbox.schedulerSettings.observe': 'Simular apenas',
  'eventInbox.schedulerSettings.assist': 'Exigir confirmação',
  'eventInbox.schedulerSettings.automatic': 'Automático dentro das concessões',
  'eventInbox.schedulerSettings.modelServiceId': 'Modelo de decisão',
  'eventInbox.schedulerSettings.executionModelServiceId':
    'Novo modelo de sessão',
  'eventInbox.schedulerSettings.missingModel': 'Não encontrou um modelo?',
  'eventInbox.schedulerSettings.modelTransport':
    'Prefira HTTPS. Apenas 127.0.0.1 e [::1] estão isentos por padrão; qualquer outra URL base HTTP, incluindo localhost, deve ser listada exatamente na configuração serve.inboxHttpModelBaseUrls. O HTTP expõe credenciais e conteúdo de eventos em texto plano.',
  'eventInbox.schedulerSettings.pools': 'Piscinas de modelo',
  'eventInbox.schedulerSettings.poolHint':
    'Apenas configuração. As piscinas não alternam modelos automaticamente nem substituem o modelo de decisão. Níveis de esforço solicitados podem não ser suportados por todos os modelos.',
  'eventInbox.schedulerSettings.pool': 'Piscina',
  'eventInbox.schedulerSettings.poolId': 'ID da piscina',
  'eventInbox.schedulerSettings.poolName': 'Nome da piscina',
  'eventInbox.schedulerSettings.purpose': 'Finalidade',
  'eventInbox.schedulerSettings.maintenance': 'Manutenção',
  'eventInbox.schedulerSettings.development': 'Desenvolvimento',
  'eventInbox.schedulerSettings.costTier': 'Nível de custo',
  'eventInbox.schedulerSettings.member': 'Membro',
  'eventInbox.schedulerSettings.memberModel': 'Modelo de membro',
  'eventInbox.schedulerSettings.effort': 'Esforço solicitado',
  'eventInbox.schedulerSettings.defaultEffort': 'Padrão do modelo',
  'eventInbox.schedulerSettings.up': 'Mover para cima',
  'eventInbox.schedulerSettings.down': 'Mover para baixo',
  'eventInbox.schedulerSettings.addMember': 'Adicionar membro',
  'eventInbox.schedulerSettings.removePool': 'Remover pool',
  'eventInbox.schedulerSettings.addPool': 'Adicionar pool',
  'eventInbox.schedulerSettings.noModels':
    'Nenhum modelo de sessão autenticada.',
  'eventInbox.schedulerSettings.invalidPool':
    'Dê a cada pool um ID único e um nome. Selecione um modelo autenticado para cada membro, habilite pelo menos um e evite pares modelo/esforço duplicados dentro de um pool.',
  'eventInbox.schedulerSettings.choose': 'Não selecionado',
  'eventInbox.schedulerSettings.inherit': 'Herdar',
  'eventInbox.schedulerSettings.unavailable': 'Indisponível',
  'eventInbox.schedulerSettings.workspaceIds': 'Projetos autorizados',
  'eventInbox.schedulerSettings.none':
    'Nenhum projeto autorizado. Selecione um projeto para adicionar conhecimentos ou políticas.',
  'eventInbox.schedulerSettings.instructions': 'Instruções',
  'eventInbox.schedulerSettings.session': 'Sessões e limites',
  'eventInbox.schedulerSettings.allowCreate': 'Permitir novas sessões',
  'eventInbox.schedulerSettings.useWorktree': 'Usar um espaço de trabalho',
  'eventInbox.schedulerSettings.strategy': 'Estratégia de sessão',
  'eventInbox.schedulerSettings.prefer_existing': 'Preferir existentes',
  'eventInbox.schedulerSettings.existing_only': 'Somente existentes',
  'eventInbox.schedulerSettings.new_per_case': 'Novo por caso',
  'eventInbox.schedulerSettings.archive': 'Arquivar sessões',
  'eventInbox.schedulerSettings.never': 'Nunca',
  'eventInbox.schedulerSettings.on_completion': 'Após conclusão',
  'eventInbox.schedulerSettings.archiveDelayMinutes':
    'Atraso de arquivamento (min)',
  'eventInbox.schedulerSettings.maxConcurrentTasks': 'Tarefas simultâneas',
  'eventInbox.schedulerSettings.maxTasksPerWorkspace': 'Tarefas por projeto',
  'eventInbox.schedulerSettings.maxConcurrentDecisions': 'Decisões simultâneas',
  'eventInbox.schedulerSettings.maxModelCallsPerHour':
    'Chamadas de modelo por hora',
  'eventInbox.schedulerSettings.maxNewSessionsPerDay': 'Novas sessões por dia',
  'eventInbox.schedulerSettings.maxAttemptsPerCase': 'Tentativas por caso',
  'eventInbox.schedulerSettings.knowledge': 'Conhecimento',
  'eventInbox.schedulerSettings.workspaceId': 'Espaço de trabalho',
  'eventInbox.schedulerSettings.source': 'Fonte',
  'eventInbox.schedulerSettings.text': 'Texto',
  'eventInbox.schedulerSettings.path': 'Caminho relativo ao projeto',
  'eventInbox.schedulerSettings.remove': 'Remover',
  'eventInbox.schedulerSettings.policy': 'Política',
  'eventInbox.schedulerSettings.enabled': 'Ativado',
  'eventInbox.schedulerSettings.id': 'ID da política',
  'eventInbox.schedulerSettings.name': 'Nome da política',
  'eventInbox.schedulerSettings.allowedActions': 'Ações permitidas',
  'eventInbox.schedulerSettings.lines':
    'Insira um ID por linha. Deixe sinais PR em branco para não filtrar.',
  'eventInbox.schedulerSettings.eventKinds': 'Tipos de evento',
  'eventInbox.schedulerSettings.prSignals': 'Sinais PR',
  'eventInbox.schedulerSettings.allowedPlaybooks': 'Playbooks permitidos',
  'eventInbox.schedulerSettings.addKnowledge': 'Adicionar conhecimento',
  'eventInbox.schedulerSettings.addPolicy': 'Adicionar política',
  'eventInbox.schedulerSettings.invalid':
    'Verifique modelos, acesso ao projeto, limites, conhecimento e campos de política obrigatórios (ID único, nome, projetos e tipos de evento).',
  'eventInbox.schedulerSettings.preview': 'Pré-visualizar correspondências',
  'eventInbox.schedulerSettings.previewScope':
    'Salve o acesso ao projeto antes de pré-visualizar projetos recém-adicionados.',
  'eventInbox.schedulerSettings.save': 'Salvar configurações',
  'eventInbox.schedulerSettings.learning': 'Aprendizado de comportamento',
  'eventInbox.schedulerSettings.learningEnabled':
    'Habilitar aprendizado de comportamento',
  'eventInbox.schedulerSettings.maxEpisodes': 'Máximo de episódios (1–10000)',
  'eventInbox.schedulerSettings.retentionDays': 'Retenção em dias (1–365)',
  'eventInbox.schedulerSettings.minPatternSupport':
    'Suporte mínimo de padrões (>= 3)',
  'eventInbox.schedulerSettings.minAgreementRate':
    'Taxa de concordância mínima (0.5–1.0)',
  'eventInbox.watchOverdue': 'Verificação de watch vencida',
  'eventInbox.watchReadOnly':
    'Somente leitura: atualizar watches e verificar a sessão do proprietário e o acesso ao espaço de trabalho.',
  'eventInbox.dismissUnavailable': 'Remoção persistente indisponível.',
  'eventInbox.navTitle': 'Inbox de Eventos',
  'eventInbox.navAttention': (v) =>
    `Caixa de Eventos · ${v?.['count'] ?? 0} precisando de atenção`,
  'eventInbox.fix': 'Consertar PR…',
  'eventInbox.fixPrompt': (v) =>
    `Verifique a ponta atual de ${v?.['pr']}. Trate este sinal: ${v?.['name']}. Verifique as alterações e informe os resultados. Não fundir nem descartar revisões.`,
  'eventInbox.mergedGroup.title': (v) =>
    `Sessões de PR mescladas para limpeza (${v?.['count'] ?? 0})`,
  'eventInbox.mergedGroup.expand': 'Expandir',
  'eventInbox.mergedGroup.collapse': 'Recolher',
  'eventInbox.mergedGroup.ackAll': 'Marcar todas como concluídas',
  'eventInbox.mergedGroup.batchCleanup': (v) =>
    `Limpeza em lote (${v?.['count'] ?? 0})`,
  'eventInbox.playbook.trigger': 'Correção tripla…',
  'eventInbox.playbook.selectLabel': 'Consertar playbook',
  'eventInbox.playbook.modelLabel': 'Modelo de execução',
  'eventInbox.playbook.keepSessionModel': 'Manter o modelo da sessão atual',
  'eventInbox.playbook.transientHint':
    'Altera o modelo apenas para esta sessão, sem modificar seu modelo padrão.',
  'eventInbox.playbook.tripleFix': 'Correção completa em três etapas',
  'eventInbox.playbook.tripleFixPrompt': (v) =>
    `Verifique a ponta atual do ${v?.['pr']}. Primeiro, resolva comentários de revisão, falhas de CI e conflitos de merge (sinal atual: ${v?.['name']}). Em seguida, execute várias passadas de autoauditoria e auditoria adversarial até ficar limpo. Por fim, verifique com testes locais realistas de ponta a ponta e reporte os resultados. Não faça merge nem rejeite revisões.`,
  'eventInbox.playbook.fixConflicts': 'Resolva conflitos de merge',
  'eventInbox.playbook.fixConflictsPrompt': (v) =>
    `Verifique a ponta atual do ${v?.['pr']} (${v?.['name']}). Faça o merge da branch base mais recente, resolva todos os conflitos de merge de forma limpa, verifique a build e os testes afetados e reporte os resultados. Não faça merge.`,
  'eventInbox.playbook.fixCiAndVerify': 'Corrija CI e verifique',
  'eventInbox.playbook.fixCiAndVerifyPrompt': (v) =>
    `Verifique a ponta atual do ${v?.['pr']} (${v?.['name']}). Diagnostique e corrija verificações de CI falhas, verifique localmente com build e testes correspondentes e reporte os resultados. Não faça merge.`,
  'eventInbox.playbook.addressReview': 'Revisar comentários de verificação',
  'eventInbox.playbook.addressReviewPrompt': (v) =>
    `Verifique o cabeçalho atual de ${v?.['pr']} (${v?.['name']}). Revise e resolva todos os comentários de verificação pendentes, verifique as alterações localmente e reporte os resultados. Não funda nem rejeita revisões.`,
  'eventInbox.title': 'Caixa de Eventos',
  'eventInbox.agent.title': 'Agente de Caixa',
  'eventInbox.agent.model': 'Selecionar modelo de assistente',
  'eventInbox.agent.notice':
    'Somente leitura. Apenas quando você analisar ou fizer uma pergunta, os resumos de eventos de todos os espaços de trabalho autorizados serão enviados ao modelo selecionado, independentemente dos filtros.',
  'eventInbox.agent.noticeCopilot':
    'A análise é somente leitura; as ações propostas são executadas apenas após sua aprovação. Os resumos de eventos de todos os espaços de trabalho autorizados são enviados ao modelo selecionado quando você analisa ou faz uma pergunta, independentemente dos filtros.',
  'eventInbox.agent.analyze': 'Analisar',
  'eventInbox.agent.ask': 'Perguntar',
  'eventInbox.agent.question': 'Pergunte sobre esses eventos…',
  'eventInbox.agent.you': 'Você',
  'eventInbox.agent.human': 'Precisa de atenção humana',
  'eventInbox.agent.watch': 'Observar',
  'eventInbox.agent.info': 'Para informações',
  'eventInbox.agent.failed': 'A análise falhou. Tente novamente.',
  'eventInbox.agent.unavailable': 'Nenhuma prévia de sessão disponível.',
  'eventInbox.agent.statsTotal': (v) => `${v?.['count'] ?? 0} eventos`,
  'eventInbox.agent.statsClustered': (v) => `${v?.['count'] ?? 0} agrupados`,
  'eventInbox.agent.statsAutoClean': (v) => `${v?.['count'] ?? 0} auto-limpeza`,
  'eventInbox.agent.statsSuppressed': (v) =>
    `${v?.['count'] ?? 0} ativos suprimidos`,
  'eventInbox.agent.actionPlanTitle': 'Ações propostas',
  'eventInbox.agent.selectAll': 'Selecionar todos os executáveis',
  'eventInbox.agent.clearSelection': 'Limpar',
  'eventInbox.agent.approveAndRun': (v) =>
    `Aprovar e executar (${v?.['count'] ?? 0})`,
  'eventInbox.agent.executing': 'Executando…',
  'eventInbox.agent.executeFailed': 'Falha na execução. Tente novamente.',
  'eventInbox.agent.executionUnavailable':
    'A execução de ações não está disponível neste daemon.',
  'eventInbox.agent.promptPreviewLabel': 'Prompt para enviar',
  'eventInbox.agent.inspectSource': 'Sessão de pré-visualização',
  'eventInbox.agent.escalationsTitle': 'Precisa de decisão humana',
  'eventInbox.agent.deferredTitle': 'Adiado / apenas manual',
  'eventInbox.agent.readOnlyBadge': 'Somente leitura',
  'eventInbox.agent.kind.archive_session': 'Arquivar sessão',
  'eventInbox.agent.kind.dispatch_playbook': 'Executar playbook',
  'eventInbox.agent.kind.escalate_human': 'Escalada humana',
  'eventInbox.agent.kind.defer': 'Adiar',
  'eventInbox.agent.risk.low': 'Baixo risco',
  'eventInbox.agent.risk.medium': 'Risco médio',
  'eventInbox.agent.risk.high': 'Alto risco',
  'eventInbox.agent.status.succeeded': 'Concluído',
  'eventInbox.agent.status.skipped_stale': 'Pulado (desatualizado)',
  'eventInbox.agent.status.skipped_busy': 'Pulado (ocupado)',
  'eventInbox.agent.status.skipped_watching': 'Pulado (em observação)',
  'eventInbox.agent.status.failed': 'Falhou',
  'eventInbox.agent.status.undone': 'Desfeito',
  'eventInbox.agent.auditTitle': (v) =>
    `Ações executadas (${v?.['count'] ?? 0})`,
  'eventInbox.agent.undo': 'Desfazer',
  'eventInbox.agent.undoFailed': 'Desfazer falhou. Tente novamente.',
  'eventInbox.agent.groupsTitle': (v) => `Grupos (${v?.['count'] ?? 0})`,
  'eventInbox.agent.showMore': (v) => `Ver mais ${v?.['count'] ?? 0}`,
  'eventInbox.agent.autopilotOn': 'Autopilot: Ativo',
  'eventInbox.agent.autopilotOff': 'Autopilot: Inativo',
  'eventInbox.agent.autopilotHint':
    'Arquiva automaticamente sessões de PR fundidas e concluídas sem chamar um modelo. Pode ser desfeito a qualquer momento.',
  'eventInbox.agent.autopilotCount': (v) =>
    `${v?.['count'] ?? 0} arquivado automaticamente`,
  'eventInbox.agent.autopilotFailed': 'Falha ao atualizar o Autopilot.',
  'eventInbox.agent.autopilotOverridden':
    'Preferência salva, mas atualmente restrita por configurações de maior prioridade.',
  'eventInbox.agent.autopilotBadge': 'Automático',
  'eventInbox.subtitle':
    'Fila de triagem de transição de estado com gerenciamento de sessão no local',
  'eventInbox.tab.inbox': 'Entrada',
  'eventInbox.tab.all': 'Todas as atividades',
  'eventInbox.tab.resolved': 'Resolvidas',
  'eventInbox.filter.all': 'Todas',
  'eventInbox.filter.blocking': 'Bloqueados',
  'eventInbox.filter.error': 'Erros',
  'eventInbox.filter.completed': 'Concluídos',
  'eventInbox.filter.pr': 'PR',
  'eventInbox.filter.ops': 'Segundo plano & Operações',
  'eventInbox.searchPlaceholder': 'Busque eventos, sessões, ramos, PRs…',
  'eventInbox.workspaceAll': 'Todos os espaços de trabalho',
  'eventInbox.workspaceStandalone': 'Autônomo',
  'eventInbox.archiveMerged': 'Arquivar sessões mescladas na visualização',
  'eventInbox.releaseIdle': 'Liberar sessões ociosas na visualização',
  'eventInbox.archiveSelected': 'Arquivar sessões para eventos selecionados',
  'eventInbox.releaseSelected':
    'Liberar memória para sessões ociosas selecionadas',
  'eventInbox.stopSelected': 'Parar sessões em execução selecionadas',
  'eventInbox.ackSelected': 'Marcar eventos selecionados como concluídos',
  'eventInbox.refresh': 'Atualizar',
  'eventInbox.binding.all': 'Todas as vinculações PR',
  'eventInbox.binding.exclude': 'Excluir revisão/verificação',
  'eventInbox.binding.only': 'Apenas revisão/verificação',
  'eventInbox.binding.merged': 'Revisão/verificação mesclada',
  'eventInbox.binding.onlyField': 'Incluir PRs por vínculo',
  'eventInbox.binding.excludeField': 'Excluir PRs por vínculo',
  'eventInbox.restore': 'Reabrir',
  'eventInbox.batchDone': 'Marcado como concluído',
  'eventInbox.undo': 'Desfazer',
  'eventInbox.clear': 'Limpar ignorâncias locais',
  'eventInbox.clearConfirm':
    'Limpar todas as ignorâncias locais em todos os espaços de trabalho deste navegador? Eventos ainda ativos serão restaurados.',
  'eventInbox.ackVisible':
    'Marcar como concluídos os eventos elegíveis na visualização',
  'eventInbox.ackVisibleCount': (v) => `Concluído (${v?.['count'] ?? 0})`,
  'eventInbox.severity.p0': 'P0 Bloqueante',
  'eventInbox.severity.p1': 'P1 Ação',
  'eventInbox.severity.p2': 'P2 Atividade',
  'eventInbox.liveEdge': 'Novo',
  'eventInbox.occurrences': (v) => `×${v?.['count'] ?? 1}`,
  'eventInbox.durationSec': (v) => `${v?.['seconds'] ?? 0} segundo`,
  'eventInbox.durationMin': (v) => `${v?.['minutes'] ?? 0} minuto`,
  'eventInbox.parentSession': (v) => `Pai: ${v?.['name'] ?? ''}`,
  'eventInbox.kind.permission_requested': 'Aguardando aprovação',
  'eventInbox.kind.question_asked': 'Aguardando resposta',
  'eventInbox.kind.sub_session_failed': 'Subsessão falhou',
  'eventInbox.kind.turn_errored': 'Turno falhou',
  'eventInbox.kind.daemon_issue': 'Alerta do daemon',
  'eventInbox.kind.pr_attention': (v) =>
    `PR #${v?.['pr'] ?? ''} precisa de ação`,
  'eventInbox.kind.sub_session_completed': 'Subsessão concluída',
  'eventInbox.kind.turn_completed': 'Turno concluído',
  'eventInbox.kind.pr_merged_cleanup': (v) =>
    `PR #${v?.['pr'] ?? ''} mesclado — pronto para arquivar`,
  'eventInbox.kind.pr_ready_to_merge': (v) =>
    `PR #${v?.['pr'] ?? ''} pronto para mesclar`,
  'eventInbox.kind.background_running': 'Trabalho ativo / em segundo plano',
  'eventInbox.kind.session_idle_resident': 'Inativo na memória (liberável)',
  'eventInbox.prTransition': (v) => `${v?.['from'] ?? ''} → ${v?.['to'] ?? ''}`,
  'eventInbox.resolved.auto_resolved': 'Resolvido automaticamente',
  'eventInbox.resolved.acked': 'Marcado como concluído',
  'eventInbox.empty.inboxTitle': 'A caixa de entrada está vazia',
  'eventInbox.empty.inboxDescription':
    'Novas aprovações, erros, etapas concluídas e alertas de PR aparecerão aqui automaticamente.',
  'eventInbox.empty.allTitle': 'Nenhum evento correspondente',
  'eventInbox.empty.allDescription':
    'Tente limpar a consulta de busca ou alternar entre filtros de espaço de trabalho e categoria.',
  'eventInbox.empty.resolvedTitle': 'Ainda não há eventos resolvidos',
  'eventInbox.empty.resolvedDescription':
    'Tratou aprovações, limpou erros e reconheceu itens que aparecem aqui.',
  'eventInbox.side.placeholderTitle':
    'Selecione um evento para tratar aqui no local',
  'eventInbox.side.placeholderDescription':
    'Clique em qualquer cartão de evento na esquerda para inspecionar e agir na sessão aqui sem sair da caixa de entrada.',
  'eventInbox.side.startTriage': 'Iniciar triagem',
  'eventInbox.side.queuePosition': (v) =>
    `${v?.['current'] ?? 0} / ${v?.['total'] ?? 0}`,
  'eventInbox.side.previous': 'Evento anterior',
  'eventInbox.side.next': 'Próximo evento',
  'eventInbox.side.doneAndNext': 'Concluído & Próximo',
  'eventInbox.side.doneAndNextHint':
    'Marque este evento como concluído e avance para o próximo item (Alt+E)',
  'eventInbox.side.ack': 'Concluído',
  'eventInbox.side.ackHint': 'Marque este evento como concluído',
  'eventInbox.side.stop': 'Parar',
  'eventInbox.side.release': 'Soltar',
  'eventInbox.side.archive': 'Arquivar',
  'eventInbox.side.openFull': 'Abrir na visão principal',
  'eventInbox.side.close': 'Fechar painel',
  'eventInbox.side.backToInbox': 'Voltar para a caixa de entrada',
  'eventInbox.side.resizeHandle':
    'Redimensionar a caixa de entrada de eventos e o painel de sessão',
  'eventInbox.side.actionFailed': (v) => `Ação falhou: ${v?.['error'] ?? ''}`,
  'eventInbox.side.paneError': 'O painel de sessão encontrou um erro',
  'eventInbox.side.eventResolvedBanner':
    'Este evento foi resolvido — você pode continuar aqui ou avançar para o próximo item.',
  'eventInbox.side.daemonIssueTitle': 'Alerta de operação do daemon',
  'eventInbox.side.daemonIssueCode': (v) => `Código: ${v?.['code'] ?? ''}`,
  'eventInbox.side.openDaemonStatus': 'Abrir status do daemon',
  'eventInbox.side.liveVoiceUnsupported':
    'Sessões de voz em tempo real abertas no espaço de trabalho principal de voz.',
  'eventInbox.side.removedWorktreeUnsupported':
    'A árvore de trabalho desta sessão foi removida do disco.',
  'eventInbox.undoToast.ackedSingle': 'Marcado como concluído',
  'eventInbox.undoToast.ackedBatch': (v) =>
    `Marcado como concluído ${v?.['count'] ?? 0}`,
  'eventInbox.undoToast.undoHint': 'Desfazer (Z)',
  'eventInbox.undoToast.dismiss': 'Dispensar aviso',
  'channels.tabs.sections': 'Seções de canal',
  'channels.tabs.settings': 'Configurações',
  'channels.tabs.logs': 'Registros de atividade',
  'channels.pairingManager.action': 'Emparelhamento',
  'channels.pairingManager.title': (v) =>
    `Gerenciar emparelhamento para ${v?.['name']}`,
  'channels.action.viewLogs': 'Registros',
  'channels.action.viewLogsNamed': (v) =>
    `Visualizar registros de atividade de ${v?.['name'] ?? 'Canal'}`,
  'sidebar.removeWorkspacePrimaryDisabled':
    'O espaço de trabalho principal não pode ser removido',
  'sidebar.removeWorkspaceStaticDisabled':
    'Este espaço de trabalho não pode ser removido em tempo de execução',
  'sidebar.removeWorkspaceStartupNotice':
    'Este espaço de trabalho foi passado via --workspace na inicialização. Removê-lo o remove agora e o exclui da reinicialização do daemon qwen; se um script de inicialização externo passar --workspace, atualize-o antes de reiniciar.',
  'sidebar.removeWorkspaceDiscoveryRecordWarning':
    'O espaço de trabalho foi removido, mas o daemon não conseguiu atualizar seu registro de descoberta. `qwen daemon restart` ainda poderá reproduzi-lo até que o registro seja gravável.',
  'eventInbox.scheduler.cases': 'Casos',
  'eventInbox.scheduler.settings': 'Configurações',
  'eventInbox.scheduler.modelSettings': 'Configurações do modelo',
  'eventInbox.scheduler.noDecisionModels':
    'Nenhum modelo de decisão disponível. Verifique o provedor de chat e sua chave de API no ambiente do daemon.',
  'eventInbox.scheduler.learning': 'Aprendizado',
  'eventInbox.scheduler.manual': 'Manual',
  'eventInbox.scheduler.events': 'Eventos brutos',
  'eventInbox.scheduler.awaiting_user': 'Aguardando decisão',
  'eventInbox.scheduler.running': 'Em execução',
  'eventInbox.scheduler.completed': 'Concluído',
  'eventInbox.scheduler.pending': 'Pendente',
  'eventInbox.scheduler.analyzing': 'Analisando',
  'eventInbox.scheduler.ready': 'Pronto',
  'eventInbox.scheduler.dispatching': 'Enviando',
  'eventInbox.scheduler.verifying': 'Verificando',
  'eventInbox.scheduler.deferred': 'Adiado',
  'eventInbox.scheduler.cancelled': 'Cancelado',
  'eventInbox.scheduler.queued': 'Enfileirado',
  'eventInbox.scheduler.calls': 'Chamadas/h',
  'eventInbox.scheduler.created': 'Novas sessões/dia',
  'eventInbox.scheduler.pause': 'Pausar',
  'eventInbox.scheduler.modelUnavailable':
    'Modelo indisponível. Retoma quando restaurado',
  'eventInbox.scheduler.failed':
    'Solicitação falhou. Atualize para verificar o estado atual.',
  'eventInbox.scheduler.conflict':
    'Alterado em outro lugar. Revise o estado mais recente antes de decidir.',
  'eventInbox.scheduler.staleEvents':
    'As versões dos eventos mudaram. Atualize as evidências antes de visualizar.',
  'eventInbox.scheduler.staleManual':
    'As versões dos eventos mudaram. Altere para Manual e execute a análise novamente; seu rascunho é mantido.',
  'eventInbox.scheduler.retry': 'Tentar novamente',
  'eventInbox.scheduler.unconfirmed':
    'A entrega não foi confirmada. Confirme o resultado do envio antes de tentar novamente ou redirecionar.',
  'eventInbox.scheduler.saved': 'Configurações salvas',
  'eventInbox.scheduler.evidence': 'Versões dos eventos',
  'eventInbox.scheduler.select':
    'Abra um caso ou execute a análise manual para visualizar.',
  'eventInbox.scheduler.empty': 'Nenhum correspondente',
  'eventInbox.scheduler.accept': 'Aprovar',
  'eventInbox.scheduler.reject': 'Rejeitar',
  'eventInbox.scheduler.defer': 'Adiar',
  'eventInbox.scheduler.cancel': 'Cancelar caso',
  'eventInbox.scheduler.session': 'ID da sessão-alvo',
  'eventInbox.scheduler.redirect': 'Redirecionar e replanejar',
  'eventInbox.scheduler.history': 'Histórico',
  'eventInbox.scheduler.more': 'Carregar mais',
  'eventInbox.learning.knowledgeTitle': 'Preferências do modelo PR',
  'eventInbox.learning.knowledgeProject':
    'Selecione um projeto autorizado acima.',
  'eventInbox.learning.knowledgeHint':
    'Somente a preferência é salva (nunca o texto bruto). Ela ajuda a alinhar planos de manutenção de PR; não troca o modelo nem altera permissões.',
  'eventInbox.learning.knowledgeExample': 'Use o Flash para manutenção',
  'eventInbox.learning.knowledgeAll': 'Qualquer sinal de PR',
  'eventInbox.learning.knowledgePreview': 'Pré-visualizar preferência',
  'eventInbox.learning.knowledgeSave': 'Confirmar salvamento',
  'eventInbox.learning.knowledgeSaved': 'Preferências salvas',
  'eventInbox.learning.knowledgeEmpty': 'Ainda não',
  'eventInbox.learning.knowledgeRevoke': 'Revogar',
  'eventInbox.learning.knowledgeConfirm': 'Confirmar revogação',
  'eventInbox.learning.knowledgeReview':
    'Preferência ambígua ou conflitante. Reescreva ou revogue a entrada conflitante.',
  'eventInbox.learning.knowledgeUnavailable':
    'Preferências indisponíveis ou desatualizadas. Recarregue e visualize novamente.',
  'eventInbox.learning.knowledgeUnsupported':
    'Este daemon não suporta gerenciamento de preferências. Atualize o daemon e recarregue.',
  'eventInbox.learning.knowledgeReload': 'Recarregar preferências',
  'eventInbox.learning.knowledgeBusy': 'Trabalhando…',
  'eventInbox.learning.maintenance': 'Manutenção',
  'eventInbox.learning.development': 'Desenvolvimento',
  'eventInbox.learning.high_capability': 'Alta capacidade',
  'eventInbox.learning.low_cost': 'Baixo custo',
  'eventInbox.learning.enabledBadge': 'Aprendizado ligado',
  'eventInbox.learning.disabledBadge': 'Aprendizado desligado',
  'eventInbox.learning.disabledHint':
    'O aprendizado está desligado por padrão. Ative-o nas Configurações para gravar novos episódios.',
  'eventInbox.learning.allWorkspaces': 'Todos os projetos autorizados',
  'eventInbox.learning.workspaceFilter': 'Filtrar por projeto',
  'eventInbox.learning.mine': 'Explorar propostas',
  'eventInbox.learning.minedNotice': 'Mineração concluída.',
  'eventInbox.learning.proposalsTitle': 'Propostas de política',
  'eventInbox.learning.proposalStatusFilter': 'Status da proposta',
  'eventInbox.learning.status_all': 'Todos os status',
  'eventInbox.learning.status_pending': 'Pendente',
  'eventInbox.learning.status_accepted': 'Aceito',
  'eventInbox.learning.status_dismissed': 'Rejeitado',
  'eventInbox.learning.status_snoozed': 'Adiado',
  'eventInbox.learning.status_superseded': 'Substituído',
  'eventInbox.learning.status_rolled_back': 'Desfeito',
  'eventInbox.learning.kind_create_policy': 'Nova política',
  'eventInbox.learning.kind_tighten_policy': 'Apertar política',
  'eventInbox.learning.kind_update_policy': 'Atualizar política',
  'eventInbox.learning.kind_experience_candidate': 'Experiência de candidato',
  'eventInbox.learning.emptyProposals':
    'Nenhuma proposta corresponde a este filtro.',
  'eventInbox.learning.support': 'Apoio',
  'eventInbox.learning.agreement': 'Concordância',
  'eventInbox.learning.contradictions': 'Contradições',
  'eventInbox.learning.falsePositiveWarning': 'Risco de falso positivo',
  'eventInbox.learning.evidenceEpisodes': 'Episódios de evidência',
  'eventInbox.learning.replaySummary': 'Reprodução S11 congelada',
  'eventInbox.learning.runReplay': 'Executar reprodução S11',
  'eventInbox.learning.samplesLabel': 'Amostras',
  'eventInbox.learning.matchedLabel': 'Correspondidos',
  'eventInbox.learning.humanDelta': 'Delta humano',
  'eventInbox.learning.callsSaved': 'Ligações salvas',
  'eventInbox.learning.modeShifts': 'Mudanças de modo',
  'eventInbox.learning.corpusDigest': 'Digesto de corpus',
  'eventInbox.learning.verdict_agree': 'Concordar',
  'eventInbox.learning.verdict_disagree': 'Discordar',
  'eventInbox.learning.verdict_false_positive': 'Falso positivo',
  'eventInbox.learning.verdict_conflict': 'Conflito',
  'eventInbox.learning.verdict_unmatched': 'Sem correspondência',
  'eventInbox.learning.accept': 'Aceitar',
  'eventInbox.learning.editAccept': 'Editar e aceitar',
  'eventInbox.learning.confirmEdited': 'Confirmar política editada',
  'eventInbox.learning.cancelEdit': 'Cancelar',
  'eventInbox.learning.repairPoolMembers':
    'Corrija, em Configurações, os membros indisponíveis do pool antes de alterar as políticas.',
  'eventInbox.learning.repairModelsForPolicy':
    'Restaurar modelos indisponíveis nas Configurações antes de aplicar alterações de política.',
  'eventInbox.learning.policyModeBlocked':
    'Este modo de política excede o modo global salvo. Aumente o modo global nas Configurações antes de aplicar.',
  'eventInbox.learning.dismiss': 'Rejeitar',
  'eventInbox.learning.snooze': 'Adiar',
  'eventInbox.learning.snoozeDays': 'Dias de adiamento',
  'eventInbox.learning.rollback': 'Desfazer',
  'eventInbox.learning.proposalAccepted': 'Proposta aceita.',
  'eventInbox.learning.proposalDismissed': 'Proposta rejeitada.',
  'eventInbox.learning.proposalSnoozed': 'Proposta pausada.',
  'eventInbox.learning.proposalRolledBack':
    'Proposta revertida para a política anterior.',
  'eventInbox.learning.experienceTitle': 'Conhecimento de experiência',
  'eventInbox.learning.experienceStatusFilter': 'Status da experiência',
  'eventInbox.learning.exp_active': 'Ativo',
  'eventInbox.learning.exp_stale': 'Desatualizado',
  'eventInbox.learning.exp_disabled': 'Desativado',
  'eventInbox.learning.addExperience': 'Adicionar experiência',
  'eventInbox.learning.skillDraft': 'Prévia do rascunho do SKILL.md',
  'eventInbox.learning.skillDraftBlocked':
    'Rascunho indisponível. Verifique os IDs de evidência ou textos sensíveis.',
  'eventInbox.learning.downloadSkill': 'Baixar rascunho (não instalado)',
  'eventInbox.learning.installSkill': 'Instalar no espaço de trabalho',
  'eventInbox.learning.reinstallSkill': 'Atualizar skill instalada',
  'eventInbox.learning.confirmInstallSkill': 'Confirmar instalação',
  'eventInbox.learning.installSkillHint':
    'Escreve um SKILL.md verificado pelo servidor neste espaço de trabalho sem conceder permissões extras.',
  'eventInbox.learning.skillInstalled': 'Instalada',
  'eventInbox.learning.skillOutdated': 'Rascunho atualizado',
  'eventInbox.learning.skillDrifted': 'Modificado no disco',
  'eventInbox.learning.skillExtraFiles': 'Arquivos não gerenciados encontrados',
  'eventInbox.learning.skillDriftWarning':
    'O SKILL.md foi modificado ou removido fora do Event Inbox. Confirme o rollback forçado somente se quiser descartar essas alterações.',
  'eventInbox.learning.skillUnverifiedWarning':
    'O SKILL.md é grande demais para verificação. Revise o arquivo manualmente antes de removê-lo.',
  'eventInbox.learning.skillExtraFilesWarning':
    'Existem arquivos não gerenciados ou links extras nesta pasta de habilidade. Remova-os manualmente para evitar perda de dados.',
  'eventInbox.learning.uninstallSkill': 'Desinstalar / Reverter',
  'eventInbox.learning.forceUninstallSkill': 'Reverter forçadamente',
  'eventInbox.learning.confirmUninstallSkill': 'Confirmar desinstalação',
  'eventInbox.learning.confirmForceUninstallSkill':
    'Confirmar desfazer a reversão à força',
  'eventInbox.learning.skillInstalledNotice':
    'Habilidade instalada no espaço de trabalho.',
  'eventInbox.learning.skillUninstalledNotice':
    'Habilidade gerenciada desinstalada e revertida.',
  'eventInbox.learning.skillActionFailed':
    'Falha ao atualizar a habilidade no espaço de trabalho. Atualize e tente novamente.',
  'eventInbox.learning.skillConflictError':
    'A pasta de destino não é gerenciada pela Caixa e foi deixada intacta.',
  'eventInbox.learning.skillStaleDraftError':
    'Rascunho da habilidade alterado desde a prévia. Atualize e revise antes de instalar.',
  'eventInbox.learning.managedSkillsTitle':
    'Outras habilidades da Caixa instaladas',
  'eventInbox.learning.skillSourceInactive': 'Experiência da fonte desativada',
  'eventInbox.learning.skillSourceOrphaned': 'Experiência da fonte removida',
  'eventInbox.learning.skillServerBlocked':
    'Instalação bloqueada pelo servidor: o rascunho contém IDs de evidência ou texto sensível.',
  'eventInbox.learning.editExperience': 'Editar',
  'eventInbox.learning.saveExperience': 'Salvar experiência',
  'eventInbox.learning.deleteExperience': 'Excluir',
  'eventInbox.learning.confirmDeleteExperience': 'Confirmar exclusão',
  'eventInbox.learning.markActive': 'Ativa',
  'eventInbox.learning.markStale': 'Desatualizado',
  'eventInbox.learning.markDisabled': 'Desativar',
  'eventInbox.learning.expTitle': 'Título',
  'eventInbox.learning.expGuidance': 'Orientação',
  'eventInbox.learning.emptyExperience':
    'Nenhuma entrada de experiência registrada ainda.',
  'eventInbox.learning.experienceSaved': 'Entrada de experiência salva.',
  'eventInbox.learning.experienceDeleted': 'Entrada de experiência excluída.',
  'eventInbox.learning.experienceChanged':
    'Esta entrada foi alterada no servidor. Cancelar e reabrir o formulário para editar a versão mais recente.',
  'eventInbox.learning.backfillTitle':
    'Reprocessamento retroativo do histórico e amostras',
  'eventInbox.learning.backfillTrigger': 'Retroagir histórico',
  'eventInbox.learning.backfillDays': 'Desde quantos dias (1–90)',
  'eventInbox.learning.backfillMaxSessions': 'Máximo de sessões (1–200)',
  'eventInbox.learning.backfillSummary': 'Retroagimento concluído',
  'eventInbox.learning.clearEpisodes': 'Limpar amostras',
  'eventInbox.learning.confirmClear': 'Confirmar limpeza',
  'eventInbox.learning.clearScope': 'Limpar escopo',
  'eventInbox.learning.clearedNotice': 'Amostras removidas',
  'eventInbox.learning.recentEpisodes': 'Episódios recentes',
  'eventInbox.learning.emptyEpisodes': 'Ainda não há episódios registrados.',
  'eventInbox.learning.loadMoreEpisodes': 'Carregar mais episódios',
  'eventInbox.learning.conflict':
    'Configurações alteradas em outro lugar (409). Estado atualizado — revise antes de tentar novamente.',
  'eventInbox.learning.forbidden':
    'Ação rejeitada pela autorização do espaço de trabalho ou pela política de não escalonamento (403).',
  'eventInbox.learning.failed':
    'Solicitação de aprendizado falhou. Atualize e tente novamente.',
  'eventInbox.learning.manageLabel': 'Gerenciar políticas e aprendizado',
  'eventInbox.learning.managePlaceholder':
    'Pergunte por que uma regra foi acionada ou proponha uma alteração de política…',
  'eventInbox.learning.manageSend': 'Enviar',
  'eventInbox.learning.manageAnswerTitle': 'Explicação somente para leitura',
  'eventInbox.learning.manageCitations': 'Citações',
  'eventInbox.learning.manageProposalTitle': 'Confirmar alteração de política',
  'eventInbox.learning.manageApply': 'Confirmar e aplicar',
  'eventInbox.learning.manageApplied': 'Alteração aplicada.',
  'eventInbox.learning.manageClose': 'Fechar',
  'eventInbox.learning.manageExpires': 'Vence em',
  'eventInbox.learning.op_patch_mode': 'Alterar modo',
  'eventInbox.learning.op_upsert_policy': 'Criar ou atualizar política',
  'eventInbox.learning.op_disable_policy': 'Desativar política',
  'eventInbox.learning.op_rollback_policy': 'Reverter política',
  'eventInbox.learning.op_update_experience': 'Atualizar experiência',
  'eventInbox.learning.op_apply_proposal': 'Aplicar proposta',
  'eventInbox.learning.op_dismiss_proposal': 'Rejeitar proposta',
  'eventInbox.learning.obsTitle': 'Ver sugestões e uso',
  'eventInbox.learning.obsRefresh': 'Atualizar observações',
  'eventInbox.learning.obsLoading': 'Carregando observações…',
  'eventInbox.learning.obsDisabled':
    'Ative o aprendizado de comportamento nas Configurações para manter as sugestões do modo Observar e o uso de tokens. Desativar o aprendizado apaga as observações salvas.',
  'eventInbox.learning.obsModeOff':
    'O modo Agente de Caixa está desativado no momento (ou pausado por modelos indisponíveis). Alterne para o modo Observar para registrar novas sugestões; as observações salvas são apagadas enquanto estiver desativado.',
  'eventInbox.learning.obsUnsupported':
    'Este daemon ainda não suporta consultas de observação persistidas. Atualize o daemon e recarregue.',
  'eventInbox.learning.obsForbidden':
    'A consulta de observação foi rejeitada porque o projeto selecionado não está autorizado.',
  'eventInbox.learning.obsFailed':
    'Falha ao carregar observações. Tente novamente para verificar.',
  'eventInbox.learning.obsRetry': 'Tentar novamente',
  'eventInbox.learning.obsEmptyAll':
    'Ainda não há sugestões do modo Observar nos projetos autorizados. Ative o modo Observar para ver aqui as sugestões diárias de triagem e o uso de tokens.',
  'eventInbox.learning.obsEmptyWorkspace':
    'Ainda não há sugestões do modo Observar para o projeto selecionado.',
  'eventInbox.learning.obsTotalSuggestions': 'Sugestões',
  'eventInbox.learning.obsWithUsage': 'Com uso',
  'eventInbox.learning.obsInputTokens': 'Tokens de entrada',
  'eventInbox.learning.obsOutputTokens': 'Tokens de saída',
  'eventInbox.learning.obsCacheRead': 'Leitura em cache',
  'eventInbox.learning.obsCacheCreation': 'Gravação de cache',
  'eventInbox.learning.obsTokenNote':
    'Os tokens de entrada incluem as contagens de leitura e gravação de cache. Nenhum custo nem esforço de raciocínio é estimado.',
  'eventInbox.learning.obsByAction': 'Por ação sugerida',
  'eventInbox.learning.obsBySignal': 'Por sinal de PR',
  'eventInbox.learning.obsByModel': 'Por modelo e tokens',
  'eventInbox.learning.obsConfiguredModel': 'Configurado',
  'eventInbox.learning.obsResponseModel': 'Resposta',
  'eventInbox.learning.obsModelUnreported': 'Não informado',
  'eventInbox.learning.obsCalls': 'Chamadas',
  'eventInbox.learning.obsRecentTitle': 'Observações recentes',
  'eventInbox.learning.obsNoUsage': 'Uso não relatado',
  'eventInbox.learning.obsLoadMore': 'Carregar mais observações',
  'eventInbox.learning.obsAction_defer': 'Adiar',
  'eventInbox.learning.obsAction_escalate_human': 'Escalar para humano',
  'eventInbox.learning.obsAction_dismiss_event': 'Desconsiderar evento',
  'eventInbox.learning.obsAction_complete_case': 'Concluir caso',
  'eventInbox.learning.obsAction_dispatch_playbook': 'Playbook de envio',
  'eventInbox.learning.obsAction_resume_session': 'Retomar sessão',
  'eventInbox.learning.obsAction_archive_session': 'Arquivar sessão',
  'eventInbox.learning.obsAction_create_session': 'Criar sessão',
  'eventInbox.home.decisions': 'Precisa da minha decisão',
  'eventInbox.home.processing': 'Em andamento',
  'eventInbox.home.events': 'Todos os eventos',
  'eventInbox.home.filters': 'Filtros',
  'eventInbox.home.reset': 'Limpar filtros',
  'eventInbox.home.empty': 'Nenhum caso nesta visão',
  'eventInbox.home.attention': 'Precisa de atenção humana',
  'eventInbox.home.watches': 'Decisões de monitoramento de PRs',
  'eventInbox.home.loadFailed': 'Não foi possível carregar as decisões.',
  'eventInbox.home.unavailable': 'As decisões não estão disponíveis.',
  'eventInbox.decision.workspace': 'Espaço de trabalho',
  'eventInbox.decision.related': 'Sessão relacionada',
  'eventInbox.decision.policies': 'Políticas',
  'eventInbox.decision.playbook': 'Playbook',
  'eventInbox.decision.action': 'Ação proposta',
  'eventInbox.decision.reason': 'Motivo',
  'eventInbox.decision.outcome': 'Resultado esperado',
  'eventInbox.decision.create_session': 'Criar uma nova sessão',
  'eventInbox.decision.resume_session': 'Retomar sessão',
  'eventInbox.decision.complete_case': 'Marcar caso como concluído',
  'eventInbox.decision.dismiss_event': 'Desconsiderar evento',
  'eventInbox.decision.rejected':
    'Proposta rejeitada. Redirecionar para replanejar ou cancelar o caso.',
  'eventInbox.decision.diagnosisReady':
    'Diagnóstico de leitura concluído. Nenhuma correção foi aplicada.',
  'eventInbox.decision.readOnlyDispatch':
    'Diagnóstico de PR em modo de leitura. Esta ação não aplicará correção.',
  'eventInbox.decision.unavailable': 'Nenhuma proposta atual para decidir.',
  'eventInbox.decision.approval':
    'A aprovação coloca esta ação na fila para uma nova avaliação antes da execução.',
  'eventInbox.decision.alternatives':
    'Rejeitar mantém o caso aberto. Adiá-lo o pausa sem lembrete. Cancelar o fecha.',
  'eventInbox.progress.proposed': 'Proposta aguardando decisão',
  'eventInbox.progress.updated': 'Atualizado',
  'eventInbox.progress.created': 'Criado',
  'eventInbox.progress.handler': 'Aceito pela sessão',
  'eventInbox.progress.unknown':
    'Entrega incerta. Verifique a sessão antes de agir.',
  'eventInbox.progress.receipt': 'Entrega confirmada',
  'eventInbox.progress.notDelivered': 'Não entregue',
  'eventInbox.progress.dispatchFailed': 'Envio falhou',
  'eventInbox.wake.later': 'Lembre mais tarde',
  'eventInbox.wake.change': 'Mudar lembrete',
  'eventInbox.wake.wakeNow': 'Despertar agora',
  'eventInbox.wake.in30m': 'Em 30 min',
  'eventInbox.wake.in2h': 'Em 2 horas',
  'eventInbox.wake.tomorrowMorning': 'Amanhã de manhã',
  'eventInbox.wake.sessionIdle': 'Quando a sessão estiver ociosa',
  'eventInbox.wake.nextUpdate': 'Na próxima atualização',
  'eventInbox.wake.customLabel': 'Hora personalizada (até 30 dias)',
  'eventInbox.wake.customApply': 'Definir lembrete',
  'eventInbox.wake.customInvalid': 'Escolha um horário futuro em até 30 dias.',
  'eventInbox.wake.activeUntil': 'Adiado até',
  'eventInbox.wake.activeSessionIdle': 'Aguardando a sessão ficar inativa',
  'eventInbox.wake.activeCaseUpdated': 'Aguardando a próxima atualização',
  'eventInbox.wake.earlyWakeNote':
    'Apenas lembrete local. Acorda cedo se o caso mudar.',
  'eventInbox.wake.snoozedSection': 'Adiado localmente',
  'eventInbox.ask.title': 'Perguntar à IA',
  'eventInbox.ask.subtitle':
    'Análise de caixa de entrada somente leitura. Nada é enviado até você pedir.',
  'eventInbox.ask.scopeLabel': 'Escopo de contexto',
  'eventInbox.ask.scopeAll': 'Todos os eventos',
  'eventInbox.ask.scopeView': 'Visualização atual',
  'eventInbox.ask.scopeSelected': 'Item selecionado',
  'eventInbox.ask.noSelectionHint':
    'Selecione um caso ou evento para restringir ao item selecionado.',
  'eventInbox.ask.promptsLabel': 'Perguntas sugeridas',
  'eventInbox.ask.promptPriority': 'O que precisa da minha atenção primeiro?',
  'eventInbox.ask.promptBlockers': 'Resuma os bloqueios e riscos atuais',
  'eventInbox.ask.promptPrs':
    'Quais PRs estão falhando ou prontos para mesclar?',
  'eventInbox.ask.promptCleanup': 'O que é seguro limpar ou adiar?',
  'eventInbox.ask.placeholder':
    'Pergunte sobre esses itens da caixa de entrada…',
  'eventInbox.ask.submit': 'Perguntar',
  'eventInbox.ask.stop': 'Parar',
  'eventInbox.ask.noModels': 'Nenhum modelo de assistente está disponível.',
  'eventInbox.ask.emptyHint':
    'Escolha um escopo e faça uma pergunta, ou selecione um prompt sugerido acima. Nenhuma solicitação de modelo será executada até que você envie.',
  'eventInbox.ask.answerTitle': 'Resposta',
  'eventInbox.ask.actionsTitle': 'Ações sugeridas (somente leitura)',
  'eventInbox.ask.actionsNotice':
    'A IA nunca executa ações nem modifica casos. Abra a visão Manual para revisar e aprovar ações executáveis.',
  'eventInbox.ask.actionsReadOnlyOnly':
    'Somente recomendações de leitura; nenhuma ação executável foi proposta.',
  'eventInbox.ask.openManual': 'Revisar no Manual',
  'eventInbox.ask.inspectEvent': 'Inspecionar evento',
  'eventInbox.ask.notice':
    'Somente leitura. O escopo se concentra apenas na sua pergunta; ao enviar, resumos de eventos de todos os espaços de trabalho autorizados podem ser enviados ao modelo selecionado.',
  'eventInbox.briefing.region': 'Resumo da caixa de entrada',
  'eventInbox.briefing.newCases': (v) => {
    const count = Number(v?.['count'] ?? 0);
    return `${count} novos ${count === 1 ? 'decisão' : 'decisões'}`;
  },
  'eventInbox.briefing.activeCount': (v) => `${v?.['count'] ?? 0} em andamento`,
  'eventInbox.briefing.manualCount': (v) =>
    `${v?.['count'] ?? 0} precisando de atenção`,
  'eventInbox.briefing.more': (v) => `+${v?.['count'] ?? 0} mais`,
  'eventInbox.briefing.dismiss': 'Rejeitar',
  'eventInbox.preference.region': 'Processando sugestão de preferência',
  'eventInbox.preference.summary': (v) =>
    `Aprovado ${v?.['count'] ?? 0}× · ${v?.['event'] ?? ''} → ${v?.['action'] ?? ''}`,
  'eventInbox.preference.reviewDraft': 'Revisar rascunho',
  'eventInbox.preference.notNow': 'Mais tarde',
  'eventInbox.preference.action.dispatch_playbook': 'Executar playbook',
  'eventInbox.preference.action.create_session': 'Criar sessão',
  'eventInbox.preference.action.dismiss_event': 'Rejeitar evento',
  'eventInbox.preference.event.permission_requested':
    'Solicitação de permissão',
  'eventInbox.preference.event.question_asked': 'Pergunta feita',
  'eventInbox.preference.event.turn_errored': 'Turno falhou',
  'eventInbox.preference.event.sub_session_failed': 'Subsessão falhou',
  'eventInbox.preference.event.turn_completed': 'Turno concluído',
  'eventInbox.preference.event.sub_session_completed': 'Subsessão concluída',
  'eventInbox.preference.event.pr_attention': 'Atenção PR',
  'eventInbox.preference.event.pr_ready_to_merge': 'PR pronto para mesclar',
  'eventInbox.preference.event.pr_merged_cleanup': 'Limpeza de PR mesclado',
  'eventInbox.preference.event.daemon_issue': 'Alerta do daemon',
  'eventInbox.preference.signal.conflict': 'Conflito de merge',
  'eventInbox.preference.signal.failingCi': 'CI falhando',
  'eventInbox.preference.signal.changesRequested': 'Alterações solicitadas',
  'eventInbox.preference.signal.unresolvedThreads': 'Threads não resolvidas',
  'eventInbox.preference.signal.behind': 'Branch atrasada',
  'eventInbox.preference.signal.mergeReady': 'Pronto para merge',
  'eventInbox.preference.signal.merged': 'Merge concluído',
  'eventInbox.outcome.region': 'Resultado do caso',
  'eventInbox.outcome.badge.ok': 'Verificado',
  'eventInbox.outcome.badge.info': 'Registrado',
  'eventInbox.outcome.badge.warning': 'Atenção',
  'eventInbox.outcome.badge.error': 'Anomalia',
  'eventInbox.outcome.title.verified_completed': 'Concluído e verificado',
  'eventInbox.outcome.title.completed_unverified':
    'Concluído sem etapa de verificação',
  'eventInbox.outcome.title.cancelled': 'Caso cancelado',
  'eventInbox.outcome.title.readonly_diagnosed':
    'Diagnóstico pronto (somente leitura)',
  'eventInbox.outcome.title.delivery_uncertain': 'Resultado de entrega incerto',
  'eventInbox.outcome.title.dispatch_failed': 'Envio falhou',
  'eventInbox.outcome.title.not_delivered': 'Não entregue à sessão',
  'eventInbox.outcome.title.needs_attention_retry':
    'Tentativas repetidas precisam de atenção',
  'eventInbox.outcome.title.in_progress':
    'Em andamento após tentativas repetidas',
  'eventInbox.outcome.summary.verified_completed':
    'A conclusão registrada é sustentada por verificação ou encerramento direto do caso.',
  'eventInbox.outcome.summary.completed_unverified':
    'O caso foi concluído sem uma etapa de verificação no histórico. Confira o resultado antes de considerá-lo resolvido.',
  'eventInbox.outcome.summary.cancelled':
    'Este caso foi cancelado sem aviso de entrega pendente.',
  'eventInbox.outcome.summary.readonly_diagnosed':
    'Inspeção concluída em modo somente leitura, sem edições ou correções aplicadas. Revise as conclusões antes de tomar uma ação.',
  'eventInbox.outcome.summary.delivery_uncertain':
    'Um envio anterior não teve confirmação de recebimento. Verifique o status e inspecione a sessão antes de tomar novas ações.',
  'eventInbox.outcome.summary.delivery_uncertain_cancelled':
    'O caso foi cancelado, mas um envio anterior ainda não teve confirmação de recebimento. Verifique a sessão antes de agir.',
  'eventInbox.outcome.summary.dispatch_failed':
    'O daemon confirmou que o envio falhou e não foi concluído. Verifique o status antes de decidir os próximos passos.',
  'eventInbox.outcome.summary.not_delivered':
    'O envio não chegou à sessão de destino. Revise o histórico ou verifique o status antes de decidir os próximos passos.',
  'eventInbox.outcome.summary.needs_attention_retry':
    'Várias tentativas não resolveram este caso. Inspecione o histórico e decida como prosseguir.',
  'eventInbox.outcome.summary.in_progress':
    'O caso ainda está ativo após várias tentativas. Verifique o status para confirmar o progresso.',
  'eventInbox.outcome.handler': 'Tratado pela sessão',
  'eventInbox.outcome.duration': 'Decorrido',
  'eventInbox.outcome.attempts': 'Tentativas',
  'eventInbox.outcome.recheck': 'Verificar status novamente',
  'eventInbox.outcome.openSession': 'Abrir sessão',
  'eventInbox.number.title': 'Eventos numerados',
  'eventInbox.number.link': 'Copiar link',
  'eventInbox.number.copy': 'Copiar número',
  'eventInbox.number.unavailable':
    'Nenhum registro correspondente ou numeração indisponível.',
  'eventInbox.number.loadFailed':
    'Não foi possível carregar os registros de eventos.',
  'eventInbox.number.readOnly': 'Registro de evento · Somente leitura',
};
