<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  // Batch schedule config — edit times here
  const schedule = [
    {
      product: 'Dates Cake with Butter Cream',
      emoji: '🎂',
      color: '#C4862B',
      times: ['07:00', '13:00', '18:00'],
      note: 'Baked fresh in small batches',
    },
    {
      product: 'Wheat Nuts Cup Cake',
      emoji: '🧁',
      color: '#8A9A5B',
      times: ['08:00', '14:00', '19:00'],
      note: 'Wholesome & healthy',
    },
    {
      product: 'Millet Dates Laddu',
      emoji: '🟤',
      color: '#9B4520',
      times: ['09:00', '15:00', '17:00'],
      note: 'Traditional recipe, modern twist',
    },
  ];

  type Countdown = { hours: string; minutes: string; seconds: string; label: string };

  let countdowns: Countdown[] = $state(schedule.map(() => ({ hours: '--', minutes: '--', seconds: '--', label: 'Calculating...' })));
  let interval: ReturnType<typeof setInterval>;

  function getNextBatch(times: string[]): { next: Date; label: string } {
    const now = new Date();
    
    for (const time of times) {
      const [h, m] = time.split(':').map(Number);
      const candidate = new Date(now);
      candidate.setHours(h, m, 0, 0);
      if (candidate > now) {
        return { next: candidate, label: `Next batch at ${time}` };
      }
    }

    // All today's batches passed — show first batch of tomorrow
    const [h, m] = times[0].split(':').map(Number);
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(h, m, 0, 0);
    return { next: tomorrow, label: `Next batch tomorrow at ${times[0]}` };
  }

  function formatDuration(ms: number): { hours: string; minutes: string; seconds: string } {
    if (ms <= 0) return { hours: '00', minutes: '00', seconds: '00' };
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const min = Math.floor((totalSeconds % 3600) / 60);
    const sec = totalSeconds % 60;
    return {
      hours:   h.toString().padStart(2, '0'),
      minutes: min.toString().padStart(2, '0'),
      seconds: sec.toString().padStart(2, '0'),
    };
  }

  function tick() {
    const now = new Date();
    countdowns = schedule.map((item) => {
      const { next, label } = getNextBatch(item.times);
      const diff = next.getTime() - now.getTime();
      const { hours, minutes, seconds } = formatDuration(diff);
      return { hours, minutes, seconds, label };
    });
  }

  onMount(() => {
    tick();
    interval = setInterval(tick, 1000);
  });

  onDestroy(() => {
    clearInterval(interval);
  });
</script>

<div class="baking-schedule">
  <div class="schedule-grid">
    {#each schedule as item, i}
      <div class="schedule-card" style="--card-color: {item.color};">
        <div class="card-header">
          <span class="emoji" aria-hidden="true">{item.emoji}</span>
          <div>
            <h3 class="product-name">{item.product}</h3>
            <p class="product-note">{item.note}</p>
          </div>
        </div>

        <div class="countdown-label">
          <span class="oven-dot" aria-hidden="true"></span>
          {countdowns[i].label}
        </div>

        <div class="countdown-display" aria-label={`Countdown: ${countdowns[i].hours} hours ${countdowns[i].minutes} minutes ${countdowns[i].seconds} seconds`}>
          <div class="time-unit">
            <span class="digits">{countdowns[i].hours}</span>
            <span class="unit-label">hrs</span>
          </div>
          <span class="separator" aria-hidden="true">:</span>
          <div class="time-unit">
            <span class="digits">{countdowns[i].minutes}</span>
            <span class="unit-label">min</span>
          </div>
          <span class="separator" aria-hidden="true">:</span>
          <div class="time-unit">
            <span class="digits">{countdowns[i].seconds}</span>
            <span class="unit-label">sec</span>
          </div>
        </div>

        <!-- Today's batch times -->
        <div class="batch-times" aria-label="Today's batch times">
          {#each item.times as time}
            <span class="batch-pill">{time}</span>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .baking-schedule {
    width: 100%;
  }

  .schedule-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  @media (min-width: 640px) {
    .schedule-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .schedule-card {
    background: rgba(253, 253, 253, 0.7);
    backdrop-filter: blur(12px);
    border: 1.5px solid rgba(196, 134, 43, 0.15);
    border-radius: 1.5rem;
    padding: 1.5rem;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .schedule-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    gap: 0.875rem;
    margin-bottom: 1rem;
  }

  .emoji {
    font-size: 2rem;
    line-height: 1;
    flex-shrink: 0;
  }

  .product-name {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: #2D2926;
    line-height: 1.3;
    margin: 0 0 0.25rem 0;
  }

  .product-note {
    font-family: 'Lora', Georgia, serif;
    font-size: 0.75rem;
    color: rgba(45, 41, 38, 0.55);
    margin: 0;
  }

  .countdown-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Lora', Georgia, serif;
    font-size: 0.78rem;
    color: var(--card-color);
    font-weight: 500;
    margin-bottom: 0.75rem;
  }

  .oven-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: var(--card-color);
    animation: pulseOven 2s ease-in-out infinite;
    flex-shrink: 0;
  }

  @keyframes pulseOven {
    0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--card-color) 40%, transparent); }
    50%       { box-shadow: 0 0 0 6px color-mix(in srgb, var(--card-color) 0%, transparent); }
  }

  .countdown-display {
    display: flex;
    align-items: flex-end;
    gap: 0.25rem;
    margin-bottom: 1rem;
    padding: 0.75rem 1rem;
    background: linear-gradient(135deg, rgba(196, 134, 43, 0.06), rgba(232, 213, 183, 0.15));
    border-radius: 0.875rem;
    border: 1px solid rgba(196, 134, 43, 0.1);
  }

  .time-unit {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
  }

  .digits {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 2rem;
    font-weight: 700;
    color: var(--card-color, #C4862B);
    line-height: 1;
    letter-spacing: 0.02em;
    transition: all 0.3s ease;
  }

  .unit-label {
    font-family: 'Lora', Georgia, serif;
    font-size: 0.6rem;
    color: rgba(45, 41, 38, 0.45);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-top: 0.25rem;
  }

  .separator {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 1.75rem;
    font-weight: 700;
    color: rgba(196, 134, 43, 0.4);
    line-height: 1;
    padding-bottom: 0.5rem;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }

  .batch-times {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
  }

  .batch-pill {
    font-family: 'Lora', Georgia, serif;
    font-size: 0.7rem;
    color: var(--card-color);
    background: color-mix(in srgb, var(--card-color) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--card-color) 25%, transparent);
    border-radius: 9999px;
    padding: 0.2rem 0.6rem;
    font-weight: 500;
  }
</style>
