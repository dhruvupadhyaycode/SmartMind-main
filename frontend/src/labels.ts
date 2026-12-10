// English display labels for the enum-like codes the API returns
// (actions, statuses, rejection/exit reasons, regimes, audit event types,
// score-breakdown keys). Display only — the codes themselves are what the
// API accepts and filters on, so they are never translated in requests.
// Unknown codes fall back to `readable()`'s title-casing in format.ts.
export const DISPLAY_LABELS: Record<string, string> = {
  // Actions / sides
  BUY: 'BUY',
  SELL: 'SELL',
  HOLD: 'HOLD',
  ALL: 'All',

  // Signal / order / position status
  PENDING: 'Pending',
  CONSUMED: 'Consumed',
  EXPIRED: 'Expired',
  VALIDATED: 'Validated',
  SUBMITTED: 'Submitted',
  FILLED: 'Filled',
  FAILED: 'Failed',
  CANCELLED: 'Cancelled',
  OPEN: 'Open',
  CLOSED: 'Closed',

  // Risk rejection reasons
  LOW_CONFIDENCE: 'Low confidence',
  STALE_SIGNAL: 'Stale signal',
  SIGNAL_WAS_HOLD: 'Signal was HOLD',
  NEGATIVE_EXPECTANCY_SETUP: 'Negative expectancy',
  MAX_POSITIONS_REACHED: 'Max positions reached',
  MAX_EXPOSURE_REACHED: 'Max exposure reached',
  DAILY_LOSS_LIMIT_HIT: 'Daily loss limit hit',
  CONSECUTIVE_LOSS_PAUSE: 'Consecutive-loss pause',
  COOLDOWN_ACTIVE: 'Cooldown active',
  KILLSWITCH_ACTIVE: 'Kill switch active',
  DUPLICATE_SIGNAL: 'Duplicate signal',
  INSUFFICIENT_BALANCE: 'Insufficient balance',
  INVALID_SIGNAL_SCHEMA: 'Invalid signal schema',
  FREQTRADE_BALANCE_UNAVAILABLE: 'Balance unavailable',
  INTERNAL_ERROR: 'Internal error',
  NO_POSITION_TO_EXIT: 'No position to exit',

  // Exit reasons (Freqtrade exit tags)
  ROI: 'Take profit (ROI)',
  MINIMAL_ROI: 'Take profit (ROI)',
  TAKE_PROFIT: 'Take profit',
  STOP_LOSS: 'Stop loss',
  STOPLOSS: 'Stop loss',
  ATR_STOPLOSS: 'ATR stop loss',
  STOPLOSS_ON_EXCHANGE: 'Stop loss on exchange',
  TRAILING_STOP_LOSS: 'Trailing stop loss',
  EXIT_SIGNAL: 'Exit signal',
  FORCE_EXIT: 'Force exit',
  FORCE_SELL: 'Force exit',
  EMERGENCY_EXIT: 'Emergency exit',
  LIQUIDATION: 'Liquidation',

  // Setup / volatility regimes
  TREND_FOLLOWING: 'Trend following',
  TREND_PULLBACK: 'Trend pullback',
  MOMENTUM_CONTINUATION: 'Momentum continuation',
  MEAN_REVERSION: 'Mean reversion',
  HIGH_VOLATILITY: 'High volatility',
  NORMAL: 'Normal',
  LOW_VOLATILITY: 'Low volatility',
  UNKNOWN: 'Unknown',

  // Sentiment
  FEAR: 'Fear',
  NEUTRAL: 'Neutral',
  GREED: 'Greed',

  // Trade-score breakdown components
  TREND: 'Trend',
  TREND_ALIGNMENT: 'Trend alignment',
  MOMENTUM: 'Momentum',
  VOLUME: 'Volume',
  REGIME: 'Market regime',
  RISK_REWARD: 'Risk/reward',
  VOLATILITY: 'Volatility',
  ASSUMED_REWARD_PCT: 'Assumed reward (%)',
  ASSUMED_REWARD_MULTIPLE: 'Assumed reward multiple',

  // Audit event types
  SIGNAL_RECEIVED: 'Signal received',
  SIGNAL_VALIDATION_FAILED: 'Signal validation failed',
  RISK_APPROVED: 'Risk: approved',
  RISK_REJECTED: 'Risk: rejected',
  ORDER_SUBMITTED: 'Order submitted',
  ORDER_FILLED: 'Order filled',
  ORDER_FAILED: 'Order failed',
  ORDER_CANCELLED: 'Order cancelled',
  POSITION_OPENED: 'Position opened',
  POSITION_CLOSED: 'Position closed',
  KILLSWITCH_ENABLED: 'Kill switch enabled',
  KILLSWITCH_DISABLED: 'Kill switch disabled',
  CONFIG_CHANGED: 'Config changed',
  RECONCILIATION_REQUIRED: 'Reconciliation required',
  LLM_TIMEOUT_STREAK: 'LLM not responding',
  LLM_TIMEOUT_RECOVERED: 'LLM recovered',
}

export function displayLabel(value: string): string | undefined {
  return DISPLAY_LABELS[value.toUpperCase()]
}
