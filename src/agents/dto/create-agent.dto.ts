import { IsOptional, IsString, MaxLength, MinLength, IsArray, ArrayMaxSize, ValidateBy } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import ipaddr from 'ipaddr.js';

export class CreateAgentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  @ApiProperty()
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  @ApiPropertyOptional()
  description?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @ValidateBy({
    name: 'isCidrList',
    validator: {
      validate: (value: unknown) => {
        if (!Array.isArray(value)) return false;
        return value.every((v: unknown) => {
          if (typeof v !== 'string') return false;
          try {
            // Reject a /0 prefix — it matches every address, making the
            // egress allowlist a no-op.
            const [, prefix] = ipaddr.parseCIDR(v);
            return prefix > 0;
          } catch {
            return false;
          }
        });
      },
      defaultMessage: () => 'each entry must be a CIDR with a non-zero prefix (e.g., 10.0.0.0/8)',
    },
  })
  @ApiPropertyOptional({ type: [String], description: 'CIDR list. Empty/omitted = any IP.' })
  egressIpAllowlist?: string[];
}

/**
 * Patch DTO for an existing agent. All fields from CreateAgentDto are optional;
 * identity is the agent's server-assigned UUID (path param), not any DTO field.
 */
export class UpdateAgentDto extends PartialType(CreateAgentDto) {}
