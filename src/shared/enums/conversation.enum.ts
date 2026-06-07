export enum ChannelKindENUM {
  SLACK = 'SLACK',
  DISCORD = 'DISCORD',
  TELEGRAM = 'TELEGRAM',
  HTTP = 'HTTP',
}

export enum ConversationRoleENUM {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
  SYSTEM = 'SYSTEM',
}

export enum PrincipalTypeENUM {
  SLACK_USER = 'SLACK_USER',
  KF_USER = 'KF_USER',
  EXTERNAL = 'EXTERNAL',
}

export enum SessionKeyStrategyENUM {
  THREAD = 'THREAD',
  CHANNEL = 'CHANNEL',
  USER = 'USER',
  CUSTOM = 'CUSTOM',
}
