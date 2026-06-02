import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ComponentBreakdownItem {
  @ApiProperty({ description: 'Component type identifier.', type: String })
  type!: string;

  @ApiProperty({ description: 'Low end of the estimated implementation minutes for this component.', type: Number })
  minutesLow!: number;

  @ApiProperty({ description: 'High end of the estimated implementation minutes for this component.', type: Number })
  minutesHigh!: number;
}

export class PreviewProServiceQuoteDTO {
  @ApiProperty({ description: 'Low end of total estimated implementation minutes.', type: Number })
  minutesLow!: number;

  @ApiProperty({ description: 'High end of total estimated implementation minutes.', type: Number })
  minutesHigh!: number;

  @ApiPropertyOptional({ description: 'Low hourly rate in string-currency form; null when unavailable.', type: String, nullable: true })
  rateLowPerHour!: string | null;

  @ApiPropertyOptional({ description: 'High hourly rate in string-currency form; null when unavailable.', type: String, nullable: true })
  rateHighPerHour!: string | null;

  @ApiPropertyOptional({ description: 'Low cost estimate in string-currency form; null when unavailable.', type: String, nullable: true })
  costLow!: string | null;

  @ApiPropertyOptional({ description: 'High cost estimate in string-currency form; null when unavailable.', type: String, nullable: true })
  costHigh!: string | null;

  @ApiProperty({ description: 'One-line headline summary of the quote.', type: String })
  headlineSummary!: string;

  @ApiProperty({ description: 'Longer narrative description of the quote.', type: String })
  narrative!: string;

  @ApiPropertyOptional({ description: 'Summary of the conversation that produced this quote; null when unavailable.', type: String, nullable: true })
  conversationSummary!: string | null;

  @ApiProperty({ description: 'Per-component breakdown of estimated implementation minutes.', type: [ComponentBreakdownItem] })
  componentBreakdown!: ComponentBreakdownItem[];
}
