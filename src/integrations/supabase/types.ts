export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      ad_events: {
        Row: {
          created_at: string
          id: number
          purpose: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          purpose: string
          user_id: number
        }
        Update: {
          created_at?: string
          id?: number
          purpose?: string
          user_id?: number
        }
        Relationships: []
      }
      admins: {
        Row: {
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      airdrop_bot_updates: {
        Row: {
          created_at: string
          status: string
          update_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          status?: string
          update_id: number
        }
        Update: {
          created_at?: string
          status?: string
          update_id?: number
        }
        Relationships: []
      }
      airdrop_reward_attempts: {
        Row: {
          anime_price: number
          created_at: string
          expires_at: string | null
          external_id: string | null
          id: string
          kind: string
          reward_anime: number
          reward_usd: number
          status: string
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anime_price: number
          created_at?: string
          expires_at?: string | null
          external_id?: string | null
          id?: string
          kind: string
          reward_anime: number
          reward_usd: number
          status?: string
          tg_id: number
          updated_at?: string
        }
        Update: {
          anime_price?: number
          created_at?: string
          expires_at?: string | null
          external_id?: string | null
          id?: string
          kind?: string
          reward_anime?: number
          reward_usd?: number
          status?: string
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "airdrop_reward_attempts_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      airdrop_tasks: {
        Row: {
          created_at: string
          id: string
          reward_usd: number
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          reward_usd: number
          title: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          reward_usd?: number
          title?: string
          url?: string
        }
        Relationships: []
      }
      anime_airdrop_bot_config: {
        Row: {
          app_url: string | null
          bot_token: string
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_url?: string | null
          bot_token: string
          created_at?: string
          id: string
          updated_at?: string
        }
        Update: {
          app_url?: string | null
          bot_token?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      anime_airdrop_bot_deliveries: {
        Row: {
          created_at: string
          status: string
          update_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          status?: string
          update_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          status?: string
          update_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      anime_airdrop_broadcast_recipients: {
        Row: {
          campaign: string
          created_at: string
          error_code: number | null
          message_id: number | null
          status: string
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign: string
          created_at?: string
          error_code?: number | null
          message_id?: number | null
          status?: string
          tg_id: number
          updated_at?: string
        }
        Update: {
          campaign?: string
          created_at?: string
          error_code?: number | null
          message_id?: number | null
          status?: string
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "anime_airdrop_broadcast_recipients_campaign_fkey"
            columns: ["campaign"]
            isOneToOne: false
            referencedRelation: "anime_airdrop_broadcasts"
            referencedColumns: ["id"]
          },
        ]
      }
      anime_airdrop_broadcasts: {
        Row: {
          created_at: string
          id: string
          lease_until: string | null
          message: string
          paused_reason: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          lease_until?: string | null
          message: string
          paused_reason?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          lease_until?: string | null
          message?: string
          paused_reason?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      anime_airdrop_gift_credits: {
        Row: {
          amount_anime: number
          anime_price_usd: number
          balance_before: number
          campaign: string
          created_at: string
          gift_usd: number
          price_observed_at: string
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_anime: number
          anime_price_usd: number
          balance_before: number
          campaign: string
          created_at?: string
          gift_usd: number
          price_observed_at: string
          tg_id: number
          updated_at?: string
        }
        Update: {
          amount_anime?: number
          anime_price_usd?: number
          balance_before?: number
          campaign?: string
          created_at?: string
          gift_usd?: number
          price_observed_at?: string
          tg_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      anime_airdrop_task_claims: {
        Row: {
          amount_anime: number
          anime_price_usd: number
          created_at: string
          reward_usd: number
          task_id: string
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_anime: number
          anime_price_usd: number
          created_at?: string
          reward_usd: number
          task_id: string
          tg_id: number
          updated_at?: string
        }
        Update: {
          amount_anime?: number
          anime_price_usd?: number
          created_at?: string
          reward_usd?: number
          task_id?: string
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "anime_airdrop_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "airdrop_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_campaigns: {
        Row: {
          created_at: string
          id: string
          name: string
          order_id: string
          player_id: number
          status: string
          target_users: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          order_id: string
          player_id: number
          status?: string
          target_users?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          order_id?: string
          player_id?: number
          status?: string
          target_users?: number
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_campaigns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceyo_campaigns_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_character_catalog: {
        Row: {
          capacity: number | null
          character_id: string
          created_at: string
          daily_spins: number
          mining_percent: number
          rewards_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number | null
          character_id: string
          created_at?: string
          daily_spins: number
          mining_percent: number
          rewards_percent: number
          updated_at?: string
        }
        Update: {
          capacity?: number | null
          character_id?: string
          created_at?: string
          daily_spins?: number
          mining_percent?: number
          rewards_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      ceyo_character_ownership: {
        Row: {
          character_id: string
          created_at: string
          order_id: string | null
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          character_id: string
          created_at?: string
          order_id?: string | null
          player_id: number
          updated_at?: string
        }
        Update: {
          character_id?: string
          created_at?: string
          order_id?: string | null
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_character_ownership_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceyo_character_ownership_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_orders: {
        Row: {
          amount_nano: number
          created_at: string
          details: NonNullable<Json>
          expires_at: string
          id: string
          item: string
          kind: string
          player_id: number
          reward: number
          status: string
          transaction_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          created_at?: string
          details?: NonNullable<Json>
          expires_at?: string
          id?: string
          item: string
          kind: string
          player_id: number
          reward?: number
          status?: string
          transaction_hash?: string | null
          updated_at?: string
        }
        Update: {
          amount_nano?: number
          created_at?: string
          details?: NonNullable<Json>
          expires_at?: string
          id?: string
          item?: string
          kind?: string
          player_id?: number
          reward?: number
          status?: string
          transaction_hash?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_orders_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_pass_completions: {
        Row: {
          created_at: string
          player_id: number
          requirement_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          player_id: number
          requirement_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          player_id?: number
          requirement_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_pass_completions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceyo_pass_completions_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "ceyo_pass_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_pass_requirements: {
        Row: {
          amount: number
          created_at: string
          id: string
          image_url: string | null
          kind: string
          published: boolean
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          image_url?: string | null
          kind: string
          published?: boolean
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          image_url?: string | null
          kind?: string
          published?: boolean
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      ceyo_passes: {
        Row: {
          created_at: string
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          player_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_passes_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_spins: {
        Row: {
          created_at: string
          id: string
          mode: string
          order_id: string | null
          player_id: number
          referral_id: number | null
          reward: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mode: string
          order_id?: string | null
          player_id: number
          referral_id?: number | null
          reward: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          mode?: string
          order_id?: string | null
          player_id?: number
          referral_id?: number | null
          reward?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ceyo_spins_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceyo_spins_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceyo_spins_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: true
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_ad_views: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          placement: string
          player_id: number
          updated_at: string
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          placement: string
          player_id: number
          updated_at?: string
          zone_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          placement?: string
          player_id?: number
          updated_at?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_ad_views_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_campaigns: {
        Row: {
          created_at: string
          id: string
          name: string
          order_id: string
          player_id: number
          status: string
          target_users: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          order_id: string
          player_id: number
          status?: string
          target_users?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          order_id?: string
          player_id?: number
          status?: string
          target_users?: number
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_campaigns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_ceyo_campaigns_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_channel_deliveries: {
        Row: {
          channel_id: number
          created_at: string
          day: string
          slot: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id: number
          created_at?: string
          day: string
          slot: number
          status?: string
          updated_at?: string
        }
        Update: {
          channel_id?: number
          created_at?: string
          day?: string
          slot?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_channel_deliveries_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_channel_referrals: {
        Row: {
          channel_id: number
          created_at: string
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id: number
          created_at?: string
          player_id: number
          updated_at?: string
        }
        Update: {
          channel_id?: number
          created_at?: string
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_channel_referrals_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_lumi_channel_referrals_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_channels: {
        Row: {
          active: boolean
          created_at: string
          id: number
          invite_url: string | null
          member_count: number
          owner_id: number
          owner_notified_at: string | null
          photo_url: string | null
          referral_code: string
          title: string
          updated_at: string
          username: string
          verified_at: string
          welcome_message_id: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id: number
          invite_url?: string | null
          member_count?: number
          owner_id: number
          owner_notified_at?: string | null
          photo_url?: string | null
          referral_code?: string
          title: string
          updated_at?: string
          username: string
          verified_at?: string
          welcome_message_id?: number | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: number
          invite_url?: string | null
          member_count?: number
          owner_id?: number
          owner_notified_at?: string | null
          photo_url?: string | null
          referral_code?: string
          title?: string
          updated_at?: string
          username?: string
          verified_at?: string
          welcome_message_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_channels_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_character_catalog: {
        Row: {
          capacity: number | null
          character_id: string
          created_at: string
          daily_spins: number
          mining_percent: number
          rewards_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number | null
          character_id: string
          created_at?: string
          daily_spins: number
          mining_percent: number
          rewards_percent: number
          updated_at?: string
        }
        Update: {
          capacity?: number | null
          character_id?: string
          created_at?: string
          daily_spins?: number
          mining_percent?: number
          rewards_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      ceyo_v2_character_ownership: {
        Row: {
          character_id: string
          created_at: string
          order_id: string | null
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          character_id: string
          created_at?: string
          order_id?: string | null
          player_id: number
          updated_at?: string
        }
        Update: {
          character_id?: string
          created_at?: string
          order_id?: string | null
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_character_ownership_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_ceyo_character_ownership_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_game_runs: {
        Row: {
          created_at: string
          finished_at: string | null
          game: string
          id: string
          player_id: number
          score: number | null
          seed: number
          started_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finished_at?: string | null
          game: string
          id?: string
          player_id: number
          score?: number | null
          seed?: number
          started_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          finished_at?: string | null
          game?: string
          id?: string
          player_id?: number
          score?: number | null
          seed?: number
          started_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_game_runs_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_orders: {
        Row: {
          amount_nano: number
          created_at: string
          details: NonNullable<Json>
          expires_at: string
          id: string
          item: string
          kind: string
          player_id: number
          reward: number
          status: string
          transaction_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          created_at?: string
          details?: NonNullable<Json>
          expires_at?: string
          id?: string
          item: string
          kind: string
          player_id: number
          reward?: number
          status?: string
          transaction_hash?: string | null
          updated_at?: string
        }
        Update: {
          amount_nano?: number
          created_at?: string
          details?: NonNullable<Json>
          expires_at?: string
          id?: string
          item?: string
          kind?: string
          player_id?: number
          reward?: number
          status?: string
          transaction_hash?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_orders_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_pass_completions: {
        Row: {
          created_at: string
          player_id: number
          requirement_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          player_id: number
          requirement_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          player_id?: number
          requirement_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_pass_completions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_ceyo_pass_completions_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_pass_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_pass_requirements: {
        Row: {
          amount: number
          created_at: string
          id: string
          image_url: string | null
          kind: string
          published: boolean
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          image_url?: string | null
          kind: string
          published?: boolean
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          image_url?: string | null
          kind?: string
          published?: boolean
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      ceyo_v2_passes: {
        Row: {
          created_at: string
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          player_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_passes_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_payments: {
        Row: {
          created_at: string
          id: string
          kind: string
          player_id: number
          reference: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          player_id: number
          reference: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          player_id?: number
          reference?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_payments_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_players: {
        Row: {
          character_id: string
          created_at: string
          first_name: string
          id: number
          photo_url: string | null
          referrer_id: number | null
          state: NonNullable<Json>
          subscribed: boolean
          updated_at: string
          username: string | null
          verified_at: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          character_id?: string
          created_at?: string
          first_name?: string
          id: number
          photo_url?: string | null
          referrer_id?: number | null
          state?: NonNullable<Json>
          subscribed?: boolean
          updated_at?: string
          username?: string | null
          verified_at?: string | null
          version?: number
        }
        Update: {
          character_id?: string
          created_at?: string
          first_name?: string
          id?: number
          photo_url?: string | null
          referrer_id?: number | null
          state?: NonNullable<Json>
          subscribed?: boolean
          updated_at?: string
          username?: string | null
          verified_at?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_players_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_post_deliveries: {
        Row: {
          chat_id: number
          created_at: string
          day: string
          slot: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          day: string
          slot?: number
          status?: string
          updated_at?: string
        }
        Update: {
          chat_id?: number
          created_at?: string
          day?: string
          slot?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ceyo_v2_referral_rewards: {
        Row: {
          coins: number
          created_at: string
          referred_id: number
          referrer_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          referred_id: number
          referrer_id: number
          updated_at?: string
        }
        Update: {
          coins?: number
          created_at?: string
          referred_id?: number
          referrer_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_referral_rewards_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_lumi_referral_rewards_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_spins: {
        Row: {
          created_at: string
          id: string
          mode: string
          order_id: string | null
          player_id: number
          referral_id: number | null
          reward: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mode: string
          order_id?: string | null
          player_id: number
          referral_id?: number | null
          reward: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          mode?: string
          order_id?: string | null
          player_id?: number
          referral_id?: number | null
          reward?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_ceyo_spins_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_ceyo_spins_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_ceyo_spins_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_tasks: {
        Row: {
          created_at: string
          handle: string
          id: string
          image_url: string | null
          kind: string
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handle?: string
          id: string
          image_url?: string | null
          kind: string
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          handle?: string
          id?: string
          image_url?: string | null
          kind?: string
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      ceyo_v2_telegram_roles: {
        Row: {
          created_at: string
          role: string
          updated_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role: string
          updated_at?: string
          user_id: number
        }
        Update: {
          created_at?: string
          role?: string
          updated_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "new_lumi_telegram_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "ceyo_v2_players"
            referencedColumns: ["id"]
          },
        ]
      }
      ceyo_v2_user_roles: {
        Row: {
          created_at: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      clau_ad_views: {
        Row: {
          completed_at: string | null
          id: string
          placement: string
          started_at: string
          tg_id: number
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          placement: string
          started_at?: string
          tg_id: number
          used_at?: string | null
        }
        Update: {
          completed_at?: string | null
          id?: string
          placement?: string
          started_at?: string
          tg_id?: number
          used_at?: string | null
        }
        Relationships: []
      }
      clau_admins: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          role: string
          tg_id: number | null
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          role?: string
          tg_id?: number | null
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          role?: string
          tg_id?: number | null
          username?: string
        }
        Relationships: []
      }
      clau_bonus_offers: {
        Row: {
          amount: number
          created_at: string
          expires_at: string
          id: string
          source: string
          tg_id: number
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expires_at?: string
          id?: string
          source: string
          tg_id: number
          used_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          expires_at?: string
          id?: string
          source?: string
          tg_id?: number
          used_at?: string | null
        }
        Relationships: []
      }
      clau_broadcasts: {
        Row: {
          created_at: string
          cursor: number
          done: boolean
          failed: number
          gift_id: string | null
          id: string
          key: string
          kind: string
          locked_until: string | null
          photo_url: string | null
          sent: number
          text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          gift_id?: string | null
          id?: string
          key: string
          kind?: string
          locked_until?: string | null
          photo_url?: string | null
          sent?: number
          text: string
        }
        Update: {
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          gift_id?: string | null
          id?: string
          key?: string
          kind?: string
          locked_until?: string | null
          photo_url?: string | null
          sent?: number
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "clau_broadcasts_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "clau_gifts"
            referencedColumns: ["id"]
          },
        ]
      }
      clau_game_sessions: {
        Row: {
          finished_at: string | null
          game: string
          id: string
          reward: number | null
          score: number | null
          started_at: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          finished_at?: string | null
          game: string
          id?: string
          reward?: number | null
          score?: number | null
          started_at?: string
          tg_id: number
        }
        Update: {
          finished_at?: string | null
          game?: string
          id?: string
          reward?: number | null
          score?: number | null
          started_at?: string
          tg_id?: number
        }
        Relationships: []
      }
      clau_gift_claims: {
        Row: {
          created_at: string
          gift_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          gift_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "clau_gift_claims_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "clau_gifts"
            referencedColumns: ["id"]
          },
        ]
      }
      clau_gifts: {
        Row: {
          amount: number
          claims: number
          created_at: string
          expires_at: string
          id: string
          max_claims: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          claims?: number
          created_at?: string
          expires_at?: string
          id?: string
          max_claims?: number | null
          title?: string
        }
        Update: {
          amount?: number
          claims?: number
          created_at?: string
          expires_at?: string
          id?: string
          max_claims?: number | null
          title?: string
        }
        Relationships: []
      }
      clau_jobs: {
        Row: {
          key: string
          last_run_at: string
        }
        ComputedFields: never
        Insert: {
          key: string
          last_run_at?: string
        }
        Update: {
          key?: string
          last_run_at?: string
        }
        Relationships: []
      }
      clau_news: {
        Row: {
          id: string
          message_id: number | null
          posted_at: string
          slot: string
          text: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          message_id?: number | null
          posted_at?: string
          slot: string
          text: string
        }
        Update: {
          id?: string
          message_id?: number | null
          posted_at?: string
          slot?: string
          text?: string
        }
        Relationships: []
      }
      clau_payments: {
        Row: {
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          expires_at: string
          id: string
          kind: string
          memo: string
          ref_id: string | null
          result: Json | null
          sender: string | null
          status: string
          tg_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          kind?: string
          memo: string
          ref_id?: string | null
          result?: Json | null
          sender?: string | null
          status?: string
          tg_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_nano?: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          kind?: string
          memo?: string
          ref_id?: string | null
          result?: Json | null
          sender?: string | null
          status?: string
          tg_id?: number
          tx_hash?: string | null
        }
        Relationships: []
      }
      clau_servers: {
        Row: {
          active: boolean
          created_at: string
          duration_days: number
          hue: number
          id: string
          name: string
          price_ton: number
          rate_per_hour: number
          slug: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          duration_days?: number
          hue?: number
          id?: string
          name: string
          price_ton: number
          rate_per_hour: number
          slug: string
          sort?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          duration_days?: number
          hue?: number
          id?: string
          name?: string
          price_ton?: number
          rate_per_hour?: number
          slug?: string
          sort?: number
        }
        Relationships: []
      }
      clau_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      clau_task_claims: {
        Row: {
          claimed_at: string | null
          started_at: string
          status: string
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          started_at?: string
          status?: string
          task_id: string
          tg_id: number
        }
        Update: {
          claimed_at?: string | null
          started_at?: string
          status?: string
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "clau_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "clau_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      clau_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      clau_user_servers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          payment_id: string | null
          rate_per_hour: number
          server_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          payment_id?: string | null
          rate_per_hour: number
          server_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          payment_id?: string | null
          rate_per_hour?: number
          server_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "clau_user_servers_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "clau_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clau_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "clau_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      clau_users: {
        Row: {
          ads_date: string | null
          ads_today: number
          ads_total: number
          balance: number
          bonus_date: string | null
          boost_from: string | null
          boost_until: string | null
          boosts_today: number
          bot_blocked: boolean
          boxes_today: number
          created_at: string
          doubles_today: number
          first_name: string | null
          free_spin_used: boolean
          games_date: string | null
          games_today: number
          games_total: number
          is_banned: boolean
          last_ad_at: string | null
          last_seen: string
          mining_ends_at: string | null
          mining_last_tick: string | null
          mining_pending: number
          mining_rate: number
          mining_started_at: string | null
          photo_url: string | null
          ref_count: number
          ref_earned: number
          referrer_id: number | null
          spins_today: number
          started_bot: boolean
          streak: number
          streak_date: string | null
          streak_lost: number
          streak_lost_at: string | null
          tg_id: number
          total_mined: number
          username: string | null
          vip_until: string | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bonus_date?: string | null
          boost_from?: string | null
          boost_until?: string | null
          boosts_today?: number
          bot_blocked?: boolean
          boxes_today?: number
          created_at?: string
          doubles_today?: number
          first_name?: string | null
          free_spin_used?: boolean
          games_date?: string | null
          games_today?: number
          games_total?: number
          is_banned?: boolean
          last_ad_at?: string | null
          last_seen?: string
          mining_ends_at?: string | null
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          spins_today?: number
          started_bot?: boolean
          streak?: number
          streak_date?: string | null
          streak_lost?: number
          streak_lost_at?: string | null
          tg_id: number
          total_mined?: number
          username?: string | null
          vip_until?: string | null
          wallet_address?: string | null
        }
        Update: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bonus_date?: string | null
          boost_from?: string | null
          boost_until?: string | null
          boosts_today?: number
          bot_blocked?: boolean
          boxes_today?: number
          created_at?: string
          doubles_today?: number
          first_name?: string | null
          free_spin_used?: boolean
          games_date?: string | null
          games_today?: number
          games_total?: number
          is_banned?: boolean
          last_ad_at?: string | null
          last_seen?: string
          mining_ends_at?: string | null
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          spins_today?: number
          started_bot?: boolean
          streak?: number
          streak_date?: string | null
          streak_lost?: number
          streak_lost_at?: string | null
          tg_id?: number
          total_mined?: number
          username?: string | null
          vip_until?: string | null
          wallet_address?: string | null
        }
        Relationships: []
      }
      clau_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          note: string | null
          processed_at: string | null
          processed_by: string | null
          status: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          tg_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          tg_id?: number
        }
        Relationships: []
      }
      crystal_ads: {
        Row: {
          created_at: string
          id: number
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          telegram_id: number
        }
        Update: {
          created_at?: string
          id?: never
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "crystal_ads_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_arcade_rounds: {
        Row: {
          bombs: number
          crystals: number
          id: string
          reward_crys: number
          score: number | null
          started_at: string
          status: string
          submitted_at: string | null
          taps: number
          telegram_id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          bombs?: number
          crystals?: number
          id: string
          reward_crys?: number
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          taps?: number
          telegram_id: number
          token: string
        }
        Update: {
          bombs?: number
          crystals?: number
          id?: string
          reward_crys?: number
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          taps?: number
          telegram_id?: number
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "crystal_arcade_rounds_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_battles: {
        Row: {
          challenger_hero: string
          challenger_id: number
          created_at: string
          id: string
          opponent_hero: string
          opponent_id: number
          reward_crys: number
          state: NonNullable<Json>
          status: string
          turns: NonNullable<Json>
          winner_id: number | null
        }
        ComputedFields: never
        Insert: {
          challenger_hero: string
          challenger_id: number
          created_at?: string
          id: string
          opponent_hero: string
          opponent_id: number
          reward_crys?: number
          state?: NonNullable<Json>
          status?: string
          turns?: NonNullable<Json>
          winner_id?: number | null
        }
        Update: {
          challenger_hero?: string
          challenger_id?: number
          created_at?: string
          id?: string
          opponent_hero?: string
          opponent_id?: number
          reward_crys?: number
          state?: NonNullable<Json>
          status?: string
          turns?: NonNullable<Json>
          winner_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "crystal_battles_challenger_id_fkey"
            columns: ["challenger_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_chests: {
        Row: {
          chest: string
          created_at: string
          id: number
          prize: number
          telegram_id: number
          tier: string
        }
        ComputedFields: never
        Insert: {
          chest: string
          created_at?: string
          id?: never
          prize: number
          telegram_id: number
          tier: string
        }
        Update: {
          chest?: string
          created_at?: string
          id?: never
          prize?: number
          telegram_id?: number
          tier?: string
        }
        Relationships: [
          {
            foreignKeyName: "crystal_chests_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_gram_payments: {
        Row: {
          amount_base: number
          created_at: string
          credited_at: string | null
          expires_at: string
          id: string
          item: string
          status: string
          telegram_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_base: number
          created_at?: string
          credited_at?: string | null
          expires_at: string
          id: string
          item: string
          status?: string
          telegram_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_base?: number
          created_at?: string
          credited_at?: string | null
          expires_at?: string
          id?: string
          item?: string
          status?: string
          telegram_id?: number
          tx_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crystal_gram_payments_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_gram_withdrawals: {
        Row: {
          address: string
          created_at: string
          crys_amount: number
          gram_amount: number
          gram_per_crys: number
          id: number
          status: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          crys_amount: number
          gram_amount: number
          gram_per_crys: number
          id?: never
          status?: string
          telegram_id: number
        }
        Update: {
          address?: string
          created_at?: string
          crys_amount?: number
          gram_amount?: number
          gram_per_crys?: number
          id?: never
          status?: string
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "crystal_gram_withdrawals_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_heroes: {
        Row: {
          created_at: string
          hero_id: string
          is_main: boolean
          level: number
          telegram_id: number
          updated_at: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hero_id: string
          is_main?: boolean
          level?: number
          telegram_id: number
          updated_at?: string
          xp?: number
        }
        Update: {
          created_at?: string
          hero_id?: string
          is_main?: boolean
          level?: number
          telegram_id?: number
          updated_at?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "crystal_heroes_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_mines: {
        Row: {
          created_at: string
          id: number
          reward: number
          streak: number
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          reward: number
          streak?: number
          telegram_id: number
        }
        Update: {
          created_at?: string
          id?: never
          reward?: number
          streak?: number
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "crystal_mines_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_players: {
        Row: {
          ads_day: string | null
          ads_pending: number
          ads_today: number
          auto_miner_level: number
          boost_until: string | null
          created_at: string
          crys: number
          daily_shard_day: string | null
          energy: number | null
          energy_cap_level: number
          energy_regen_level: number
          energy_updated_at: string | null
          first_name: string
          keys: number
          last_mine_at: string | null
          last_mine_day: string | null
          last_seen_at: string | null
          mining_power: number
          missions_claimed: string
          missions_day: string | null
          missions_progress: string
          premium_chest_day: string | null
          premium_until: string | null
          referral_rewarded: boolean
          referred_by: number | null
          shards: number
          spin_day: string | null
          spins_extra: number
          spins_used: number
          streak: number
          telegram_id: number
          total_chests: number
          total_mined: number
          total_taps: number
          welcome_claimed: boolean
          xp: number
        }
        ComputedFields: never
        Insert: {
          ads_day?: string | null
          ads_pending?: number
          ads_today?: number
          auto_miner_level?: number
          boost_until?: string | null
          created_at?: string
          crys?: number
          daily_shard_day?: string | null
          energy?: number | null
          energy_cap_level?: number
          energy_regen_level?: number
          energy_updated_at?: string | null
          first_name?: string
          keys?: number
          last_mine_at?: string | null
          last_mine_day?: string | null
          last_seen_at?: string | null
          mining_power?: number
          missions_claimed?: string
          missions_day?: string | null
          missions_progress?: string
          premium_chest_day?: string | null
          premium_until?: string | null
          referral_rewarded?: boolean
          referred_by?: number | null
          shards?: number
          spin_day?: string | null
          spins_extra?: number
          spins_used?: number
          streak?: number
          telegram_id: number
          total_chests?: number
          total_mined?: number
          total_taps?: number
          welcome_claimed?: boolean
          xp?: number
        }
        Update: {
          ads_day?: string | null
          ads_pending?: number
          ads_today?: number
          auto_miner_level?: number
          boost_until?: string | null
          created_at?: string
          crys?: number
          daily_shard_day?: string | null
          energy?: number | null
          energy_cap_level?: number
          energy_regen_level?: number
          energy_updated_at?: string | null
          first_name?: string
          keys?: number
          last_mine_at?: string | null
          last_mine_day?: string | null
          last_seen_at?: string | null
          mining_power?: number
          missions_claimed?: string
          missions_day?: string | null
          missions_progress?: string
          premium_chest_day?: string | null
          premium_until?: string | null
          referral_rewarded?: boolean
          referred_by?: number | null
          shards?: number
          spin_day?: string | null
          spins_extra?: number
          spins_used?: number
          streak?: number
          telegram_id?: number
          total_chests?: number
          total_mined?: number
          total_taps?: number
          welcome_claimed?: boolean
          xp?: number
        }
        Relationships: []
      }
      crystal_purchases: {
        Row: {
          charge_id: string
          created_at: string
          id: number
          item: string
          payload: string | null
          stars: number
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          charge_id: string
          created_at?: string
          id?: never
          item: string
          payload?: string | null
          stars: number
          telegram_id: number
        }
        Update: {
          charge_id?: string
          created_at?: string
          id?: never
          item?: string
          payload?: string | null
          stars?: number
          telegram_id?: number
        }
        Relationships: []
      }
      crystal_referrals: {
        Row: {
          created_at: string
          id: number
          referred_id: number
          referrer_id: number
          rewarded: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          referred_id: number
          referrer_id: number
          rewarded?: boolean
        }
        Update: {
          created_at?: string
          id?: never
          referred_id?: number
          referrer_id?: number
          rewarded?: boolean
        }
        Relationships: []
      }
      crystal_spins: {
        Row: {
          amount: number
          created_at: string
          id: number
          kind: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: never
          kind: string
          telegram_id: number
        }
        Update: {
          amount?: number
          created_at?: string
          id?: never
          kind?: string
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "crystal_spins_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      crystal_ton_payments: {
        Row: {
          amount_nanoton: number
          created_at: string
          credited_at: string | null
          expires_at: string
          id: string
          item: string
          status: string
          telegram_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_nanoton: number
          created_at?: string
          credited_at?: string | null
          expires_at: string
          id: string
          item: string
          status?: string
          telegram_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_nanoton?: number
          created_at?: string
          credited_at?: string | null
          expires_at?: string
          id?: string
          item?: string
          status?: string
          telegram_id?: number
          tx_hash?: string | null
        }
        Relationships: []
      }
      crystal_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          fee_ton: number
          id: number
          status: string
          telegram_id: number
          ton_amount: number | null
          ton_per_crys: number | null
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          fee_ton?: number
          id?: never
          status?: string
          telegram_id: number
          ton_amount?: number | null
          ton_per_crys?: number | null
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          fee_ton?: number
          id?: never
          status?: string
          telegram_id?: number
          ton_amount?: number | null
          ton_per_crys?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "crystal_withdrawals_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "crystal_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      gama_ad_views: {
        Row: {
          created_at: string
          id: number
          purpose: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          purpose: string
          user_id: number
        }
        Update: {
          created_at?: string
          id?: number
          purpose?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_ad_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_admins: {
        Row: {
          added_by: string | null
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      gama_game_sessions: {
        Row: {
          finished: boolean
          game: string
          id: string
          reward: number
          score: number
          started_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          finished?: boolean
          game: string
          id?: string
          reward?: number
          score?: number
          started_at?: string
          user_id: number
        }
        Update: {
          finished?: boolean
          game?: string
          id?: string
          reward?: number
          score?: number
          started_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_game_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_gifts: {
        Row: {
          amount: number
          claimed: boolean
          claimed_at: string | null
          created_at: string
          expires_at: string
          id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id: number
        }
        Update: {
          amount?: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_jobs: {
        Row: {
          created_at: string
          cursor: number
          done: boolean
          key: string
          sent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor?: number
          done?: boolean
          key: string
          sent?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          cursor?: number
          done?: boolean
          key?: string
          sent?: number
          updated_at?: string
        }
        Relationships: []
      }
      gama_news: {
        Row: {
          body: string
          created_at: string
          id: string
          message_id: number | null
          slot: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          message_id?: number | null
          slot: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          message_id?: number | null
          slot?: string
        }
        Relationships: []
      }
      gama_payments: {
        Row: {
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          expires_at: string
          id: string
          kind: string
          memo: string
          ref_id: string | null
          status: string
          tx_hash: string | null
          user_id: number
          wallet: string | null
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          kind?: string
          memo: string
          ref_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id: number
          wallet?: string | null
        }
        Update: {
          amount_nano?: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          kind?: string
          memo?: string
          ref_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id?: number
          wallet?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gama_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_post_pipeline: {
        Row: {
          created_at: string
          key: string
          lease_until: string | null
          paused_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          lease_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          key?: string
          lease_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      gama_servers: {
        Row: {
          active: boolean
          created_at: string
          duration_days: number
          id: string
          name: string
          price_ton: number
          rate_per_hour: number
          slug: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          duration_days?: number
          id?: string
          name: string
          price_ton: number
          rate_per_hour: number
          slug: string
          sort?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          duration_days?: number
          id?: string
          name?: string
          price_ton?: number
          rate_per_hour?: number
          slug?: string
          sort?: number
        }
        Relationships: []
      }
      gama_task_claims: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "gama_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gama_task_claims_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          image_url: string | null
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          kind?: string
          reward: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      gama_user_servers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          payment_id: string | null
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          payment_id?: string | null
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          payment_id?: string | null
          rate_per_hour?: number
          server_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "gama_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gama_user_servers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gama_users: {
        Row: {
          ads_date: string | null
          ads_today: number
          ads_total: number
          balance: number
          bot_blocked: boolean
          created_at: string
          first_name: string | null
          games_date: string | null
          games_today: number
          games_total: number
          is_banned: boolean
          last_ad_at: string | null
          last_seen: string
          mining_last_tick: string | null
          mining_pending: number
          mining_rate: number
          mining_started_at: string | null
          photo_url: string | null
          ref_count: number
          ref_earned: number
          referrer_id: number | null
          session_boosts: number
          started_bot: boolean
          tg_id: number
          total_mined: number
          username: string | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          created_at?: string
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          games_total?: number
          is_banned?: boolean
          last_ad_at?: string | null
          last_seen?: string
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          session_boosts?: number
          started_bot?: boolean
          tg_id: number
          total_mined?: number
          username?: string | null
          wallet_address?: string | null
        }
        Update: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          created_at?: string
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          games_total?: number
          is_banned?: boolean
          last_ad_at?: string | null
          last_seen?: string
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          session_boosts?: number
          started_bot?: boolean
          tg_id?: number
          total_mined?: number
          username?: string | null
          wallet_address?: string | null
        }
        Relationships: []
      }
      gama_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          note: string | null
          processed_at: string | null
          status: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          status?: string
          user_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          status?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gama_withdrawals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gama_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      game_sessions: {
        Row: {
          finished: boolean
          game: string
          id: string
          reward: number
          started_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          finished?: boolean
          game: string
          id?: string
          reward?: number
          started_at?: string
          user_id: number
        }
        Update: {
          finished?: boolean
          game?: string
          id?: string
          reward?: number
          started_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "game_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gemston_ad_views: {
        Row: {
          claimed_at: string | null
          created_at: string
          id: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          created_at?: string
          id?: string
          telegram_id: number
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          id?: string
          telegram_id?: number
        }
        Relationships: []
      }
      gemston_players: {
        Row: {
          created_at: string
          first_name: string
          referrer_id: number | null
          telegram_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_name?: string
          referrer_id?: number | null
          telegram_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_name?: string
          referrer_id?: number | null
          telegram_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gemston_players_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "gemston_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      gemston_referral_rewards: {
        Row: {
          coin_price_usd: number | null
          created_at: string
          credited_at: string | null
          gemston_amount: number | null
          invitee_id: number
          inviter_id: number
          reward_usd: number
          updated_at: string
          withdrawal_id: string
        }
        ComputedFields: never
        Insert: {
          coin_price_usd?: number | null
          created_at?: string
          credited_at?: string | null
          gemston_amount?: number | null
          invitee_id: number
          inviter_id: number
          reward_usd?: number
          updated_at?: string
          withdrawal_id: string
        }
        Update: {
          coin_price_usd?: number | null
          created_at?: string
          credited_at?: string | null
          gemston_amount?: number | null
          invitee_id?: number
          inviter_id?: number
          reward_usd?: number
          updated_at?: string
          withdrawal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gemston_referral_rewards_invitee_id_fkey"
            columns: ["invitee_id"]
            isOneToOne: true
            referencedRelation: "gemston_players"
            referencedColumns: ["telegram_id"]
          },
          {
            foreignKeyName: "gemston_referral_rewards_inviter_id_fkey"
            columns: ["inviter_id"]
            isOneToOne: false
            referencedRelation: "gemston_players"
            referencedColumns: ["telegram_id"]
          },
          {
            foreignKeyName: "gemston_referral_rewards_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: true
            referencedRelation: "gemston_verified_withdrawals"
            referencedColumns: ["id"]
          },
        ]
      }
      gemston_verified_withdrawals: {
        Row: {
          amount: number
          created_at: string
          currency: string
          destination: string
          id: string
          telegram_id: number
          transaction_hash: string
          updated_at: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency: string
          destination: string
          id?: string
          telegram_id: number
          transaction_hash: string
          updated_at?: string
          verified_at: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          destination?: string
          id?: string
          telegram_id?: number
          transaction_hash?: string
          updated_at?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gemston_verified_withdrawals_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "gemston_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      gifts: {
        Row: {
          amount: number
          claimed: boolean
          claimed_at: string | null
          created_at: string
          id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          id?: string
          user_id: number
        }
        Update: {
          amount?: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      gm_broadcasts: {
        Row: {
          created_at: string
          cursor: number
          done: boolean
          failed: number
          sent: number
          slot: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          sent?: number
          slot: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          sent?: number
          slot?: string
          updated_at?: string
        }
        Relationships: []
      }
      gm_challenge_runs: {
        Row: {
          ads_required: number
          created_at: string
          day: string
          id: string
          level: number
          reward: number
          updated_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          ads_required: number
          created_at?: string
          day?: string
          id?: string
          level: number
          reward: number
          updated_at?: string
          user_id: number
        }
        Update: {
          ads_required?: number
          created_at?: string
          day?: string
          id?: string
          level?: number
          reward?: number
          updated_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_challenge_runs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_gifts: {
        Row: {
          amount: number
          claimed_at: string | null
          created_at: string
          expires_at: string
          id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id: number
        }
        Update: {
          amount?: number
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_kv: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      gm_payments: {
        Row: {
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          expires_at: string
          id: string
          memo: string
          purpose: string
          sender: string | null
          server_id: number | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          memo: string
          purpose: string
          sender?: string | null
          server_id?: number | null
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          amount_nano?: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          memo?: string
          purpose?: string
          sender?: string | null
          server_id?: number | null
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_payments_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "gm_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gm_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_posts: {
        Row: {
          caption: string | null
          created_at: string
          error: string | null
          message_id: number | null
          slot: string
          status: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          error?: string | null
          message_id?: number | null
          slot: string
          status?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          error?: string | null
          message_id?: number | null
          slot?: string
          status?: string
        }
        Relationships: []
      }
      gm_servers: {
        Row: {
          active: boolean
          daily_rate: number
          duration_days: number
          hue: number
          id: number
          image: string
          max_per_user: number
          name: string
          price: number
          tier: string
          unlock: string
          unlock_target: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          daily_rate: number
          duration_days: number
          hue?: number
          id: number
          image: string
          max_per_user?: number
          name: string
          price?: number
          tier: string
          unlock?: string
          unlock_target?: number
        }
        Update: {
          active?: boolean
          daily_rate?: number
          duration_days?: number
          hue?: number
          id?: number
          image?: string
          max_per_user?: number
          name?: string
          price?: number
          tier?: string
          unlock?: string
          unlock_target?: number
        }
        Relationships: []
      }
      gm_staff: {
        Row: {
          added_by: number | null
          created_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: number | null
          created_at?: string
          username: string
        }
        Update: {
          added_by?: number | null
          created_at?: string
          username?: string
        }
        Relationships: []
      }
      gm_task_done: {
        Row: {
          completed_at: string | null
          started_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          started_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          completed_at?: string | null
          started_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_task_done_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "gm_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gm_task_done_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          created_by: number | null
          description: string | null
          id: string
          kind: string
          required: number
          reward: number
          sort: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: number | null
          description?: string | null
          id?: string
          kind: string
          required?: number
          reward?: number
          sort?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: number | null
          description?: string | null
          id?: string
          kind?: string
          required?: number
          reward?: number
          sort?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      gm_user_servers: {
        Row: {
          daily_rate: number
          expires_at: string
          id: string
          server_id: number
          source: string
          started_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          daily_rate: number
          expires_at: string
          id?: string
          server_id: number
          source?: string
          started_at?: string
          user_id: number
        }
        Update: {
          daily_rate?: number
          expires_at?: string
          id?: string
          server_id?: number
          source?: string
          started_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "gm_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gm_user_servers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_users: {
        Row: {
          ads_day: string | null
          ads_today: number
          ads_total: number
          balance: number
          bot_blocked: boolean
          bot_started: boolean
          created_at: string
          first_name: string
          id: number
          language_code: string | null
          last_ad_at: string | null
          last_claim_at: string
          last_name: string | null
          last_seen_at: string
          photo_url: string | null
          referral_earnings: number
          referrals_count: number
          referrer_id: number | null
          total_deposited: number
          total_mined: number
          total_withdrawn: number
          username: string | null
          withdraw_unlocked: boolean
        }
        ComputedFields: never
        Insert: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string
          id: number
          language_code?: string | null
          last_ad_at?: string | null
          last_claim_at?: string
          last_name?: string | null
          last_seen_at?: string
          photo_url?: string | null
          referral_earnings?: number
          referrals_count?: number
          referrer_id?: number | null
          total_deposited?: number
          total_mined?: number
          total_withdrawn?: number
          username?: string | null
          withdraw_unlocked?: boolean
        }
        Update: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string
          id?: number
          language_code?: string | null
          last_ad_at?: string | null
          last_claim_at?: string
          last_name?: string | null
          last_seen_at?: string
          photo_url?: string | null
          referral_earnings?: number
          referrals_count?: number
          referrer_id?: number | null
          total_deposited?: number
          total_mined?: number
          total_withdrawn?: number
          username?: string | null
          withdraw_unlocked?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "gm_users_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      gm_wallet_proofs: {
        Row: {
          amount_nano: number
          attempt_at: string | null
          chain_time: string
          created_at: string
          destination: string
          error: string | null
          message_hash: string
          status: string
          telegram_message_id: number | null
          transaction_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          attempt_at?: string | null
          chain_time: string
          created_at?: string
          destination: string
          error?: string | null
          message_hash: string
          status?: string
          telegram_message_id?: number | null
          transaction_hash: string
          updated_at?: string
        }
        Update: {
          amount_nano?: number
          attempt_at?: string | null
          chain_time?: string
          created_at?: string
          destination?: string
          error?: string | null
          message_hash?: string
          status?: string
          telegram_message_id?: number | null
          transaction_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      gm_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          note: string | null
          processed_at: string | null
          processed_by: number | null
          proof_attempt_at: string | null
          proof_error: string | null
          proof_message_id: number | null
          proof_status: string
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: number | null
          proof_attempt_at?: string | null
          proof_error?: string | null
          proof_message_id?: number | null
          proof_status?: string
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: number | null
          proof_attempt_at?: string | null
          proof_error?: string | null
          proof_message_id?: number | null
          proof_status?: string
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "gm_withdrawals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "gm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_broadcasts: {
        Row: {
          button_text: string | null
          created_at: string
          cursor: number
          done: boolean
          failed: number
          gift_id: string | null
          id: string
          locked_until: string | null
          photo: string | null
          sent: number
          slot_key: string | null
          text: string
        }
        ComputedFields: never
        Insert: {
          button_text?: string | null
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          gift_id?: string | null
          id?: string
          locked_until?: string | null
          photo?: string | null
          sent?: number
          slot_key?: string | null
          text: string
        }
        Update: {
          button_text?: string | null
          created_at?: string
          cursor?: number
          done?: boolean
          failed?: number
          gift_id?: string | null
          id?: string
          locked_until?: string | null
          photo?: string | null
          sent?: number
          slot_key?: string | null
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "grm_broadcasts_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "grm_gift_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_gift_campaigns: {
        Row: {
          amount: number
          claims: number
          created_at: string
          expires_at: string
          id: string
          key: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          claims?: number
          created_at?: string
          expires_at: string
          id?: string
          key?: string | null
        }
        Update: {
          amount?: number
          claims?: number
          created_at?: string
          expires_at?: string
          id?: string
          key?: string | null
        }
        Relationships: []
      }
      grm_gift_claims: {
        Row: {
          campaign_id: string
          created_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          user_id: number
        }
        Update: {
          campaign_id?: string
          created_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "grm_gift_claims_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "grm_gift_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_jobs: {
        Row: {
          key: string
          last_run_at: string | null
          locked_until: string | null
        }
        ComputedFields: never
        Insert: {
          key: string
          last_run_at?: string | null
          locked_until?: string | null
        }
        Update: {
          key?: string
          last_run_at?: string | null
          locked_until?: string | null
        }
        Relationships: []
      }
      grm_payments: {
        Row: {
          amount_nano: number
          comment: string
          confirmed_at: string | null
          created_at: string
          id: string
          purpose: string
          sender: string | null
          server_id: number | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          comment: string
          confirmed_at?: string | null
          created_at?: string
          id?: string
          purpose: string
          sender?: string | null
          server_id?: number | null
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          amount_nano?: number
          comment?: string
          confirmed_at?: string | null
          created_at?: string
          id?: string
          purpose?: string
          sender?: string | null
          server_id?: number | null
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: []
      }
      grm_servers: {
        Row: {
          active: boolean
          daily_rate: number
          duration_days: number
          hue: number
          id: number
          image: number
          max_per_user: number
          name: string
          price: number
          tier: number
          unlock: string
          unlock_target: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          daily_rate: number
          duration_days?: number
          hue?: number
          id: number
          image?: number
          max_per_user?: number
          name: string
          price?: number
          tier?: number
          unlock?: string
          unlock_target?: number
        }
        Update: {
          active?: boolean
          daily_rate?: number
          duration_days?: number
          hue?: number
          id?: number
          image?: number
          max_per_user?: number
          name?: string
          price?: number
          tier?: number
          unlock?: string
          unlock_target?: number
        }
        Relationships: []
      }
      grm_staff: {
        Row: {
          added_by: string | null
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      grm_task_done: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "grm_task_done_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "grm_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_task_starts: {
        Row: {
          started_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          started_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          started_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "grm_task_starts_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "grm_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_tasks: {
        Row: {
          active: boolean
          channel: string | null
          created_at: string
          created_by: number | null
          description: string
          id: string
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          channel?: string | null
          created_at?: string
          created_by?: number | null
          description?: string
          id?: string
          kind: string
          reward: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          channel?: string | null
          created_at?: string
          created_by?: number | null
          description?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      grm_user_servers: {
        Row: {
          daily_rate: number
          expires_at: string
          id: string
          server_id: number
          source: string
          started_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          daily_rate: number
          expires_at: string
          id?: string
          server_id: number
          source?: string
          started_at?: string
          user_id: number
        }
        Update: {
          daily_rate?: number
          expires_at?: string
          id?: string
          server_id?: number
          source?: string
          started_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "grm_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "grm_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      grm_users: {
        Row: {
          ads_day: string | null
          ads_today: number
          ads_total: number
          balance: number
          bot_blocked: boolean
          bot_started: boolean
          created_at: string
          first_name: string
          lang: string | null
          last_ad_at: string | null
          last_claim_at: string
          last_seen_at: string
          photo_url: string | null
          ref_earnings: number
          referrals_count: number
          referrals_joined: number
          referrer_id: number | null
          tg_id: number
          total_deposited: number
          total_mined: number
          total_withdrawn: number
          unlocked: boolean
          unlocked_at: string | null
          username: string | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string
          lang?: string | null
          last_ad_at?: string | null
          last_claim_at?: string
          last_seen_at?: string
          photo_url?: string | null
          ref_earnings?: number
          referrals_count?: number
          referrals_joined?: number
          referrer_id?: number | null
          tg_id: number
          total_deposited?: number
          total_mined?: number
          total_withdrawn?: number
          unlocked?: boolean
          unlocked_at?: string | null
          username?: string | null
          wallet_address?: string | null
        }
        Update: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string
          lang?: string | null
          last_ad_at?: string | null
          last_claim_at?: string
          last_seen_at?: string
          photo_url?: string | null
          ref_earnings?: number
          referrals_count?: number
          referrals_joined?: number
          referrer_id?: number | null
          tg_id?: number
          total_deposited?: number
          total_mined?: number
          total_withdrawn?: number
          unlocked?: boolean
          unlocked_at?: string | null
          username?: string | null
          wallet_address?: string | null
        }
        Relationships: []
      }
      grm_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          note: string | null
          processed_at: string | null
          processed_by: number | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: number | null
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: number | null
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: []
      }
      hm27_ad_views: {
        Row: {
          created_at: string
          id: string
          reward: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reward?: number
          tg_id: number
        }
        Update: {
          created_at?: string
          id?: string
          reward?: number
          tg_id?: number
        }
        Relationships: []
      }
      hm27_game_plays: {
        Row: {
          created_at: string
          game: string
          id: string
          reward: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game: string
          id?: string
          reward: number
          tg_id: number
        }
        Update: {
          created_at?: string
          game?: string
          id?: string
          reward?: number
          tg_id?: number
        }
        Relationships: []
      }
      hm27_gifts: {
        Row: {
          amount: number
          claimed: boolean
          created_at: string
          id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed?: boolean
          created_at?: string
          id?: string
          tg_id: number
        }
        Update: {
          amount?: number
          claimed?: boolean
          created_at?: string
          id?: string
          tg_id?: number
        }
        Relationships: []
      }
      hm27_payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          memo: string
          server_id: string
          status: string
          tg_id: number
          tx_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          memo: string
          server_id: string
          status?: string
          tg_id: number
          tx_hash?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          memo?: string
          server_id?: string
          status?: string
          tg_id?: number
          tx_hash?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      hm27_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: string
          username: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      hm27_servers: {
        Row: {
          id: string
          image: string
          name: string
          price_ton: number
          rate: number
          sort: number
        }
        ComputedFields: never
        Insert: {
          id: string
          image: string
          name: string
          price_ton: number
          rate: number
          sort?: number
        }
        Update: {
          id?: string
          image?: string
          name?: string
          price_ton?: number
          rate?: number
          sort?: number
        }
        Relationships: []
      }
      hm27_task_done: {
        Row: {
          created_at: string
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "hm27_task_done_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "hm27_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      hm27_tasks: {
        Row: {
          active: boolean
          created_at: string
          id: string
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      hm27_user_servers: {
        Row: {
          created_at: string
          id: string
          server_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          server_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          id?: string
          server_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "hm27_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "hm27_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      hm27_users: {
        Row: {
          balance: number
          base_rate: number
          created_at: string
          first_name: string | null
          last_checkin: string | null
          mining_started_at: string | null
          ref_count: number
          referrer_id: number | null
          tg_id: number
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number
          base_rate?: number
          created_at?: string
          first_name?: string | null
          last_checkin?: string | null
          mining_started_at?: string | null
          ref_count?: number
          referrer_id?: number | null
          tg_id: number
          updated_at?: string
          username?: string | null
        }
        Update: {
          balance?: number
          base_rate?: number
          created_at?: string
          first_name?: string | null
          last_checkin?: string | null
          mining_started_at?: string | null
          ref_count?: number
          referrer_id?: number | null
          tg_id?: number
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      hm27_withdrawals: {
        Row: {
          amount: number
          created_at: string
          id: string
          status: string
          tg_id: number
          updated_at: string
          wallet: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          status?: string
          tg_id: number
          updated_at?: string
          wallet: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          status?: string
          tg_id?: number
          updated_at?: string
          wallet?: string
        }
        Relationships: []
      }
      job_runs: {
        Row: {
          created_at: string
          cursor_id: number
          done: boolean
          key: string
          sent: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor_id?: number
          done?: boolean
          key: string
          sent?: number
        }
        Update: {
          created_at?: string
          cursor_id?: number
          done?: boolean
          key?: string
          sent?: number
        }
        Relationships: []
      }
      lumen_gift_claims: {
        Row: {
          created_at: string
          gift_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          gift_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumen_gift_claims_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "lumen_gifts"
            referencedColumns: ["id"]
          },
        ]
      }
      lumen_gifts: {
        Row: {
          amount: number
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      lumen_jobs: {
        Row: {
          cursor: number
          last_run: string
          name: string
        }
        ComputedFields: never
        Insert: {
          cursor?: number
          last_run?: string
          name: string
        }
        Update: {
          cursor?: number
          last_run?: string
          name?: string
        }
        Relationships: []
      }
      lumen_payments: {
        Row: {
          amount_ton: number
          comment: string
          created_at: string
          id: string
          server_id: string | null
          status: string
          tg_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_ton: number
          comment: string
          created_at?: string
          id?: string
          server_id?: string | null
          status?: string
          tg_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_ton?: number
          comment?: string
          created_at?: string
          id?: string
          server_id?: string | null
          status?: string
          tg_id?: number
          tx_hash?: string | null
        }
        Relationships: []
      }
      lumen_servers: {
        Row: {
          id: string
          image: string
          name: string
          price_ton: number
          rate_boost: number
          sort: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          image: string
          name: string
          price_ton: number
          rate_boost: number
          sort?: number
        }
        Update: {
          id?: string
          image?: string
          name?: string
          price_ton?: number
          rate_boost?: number
          sort?: number
        }
        Relationships: []
      }
      lumen_task_admins: {
        Row: {
          created_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          username: string
        }
        Update: {
          created_at?: string
          username?: string
        }
        Relationships: []
      }
      lumen_task_done: {
        Row: {
          created_at: string
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumen_task_done_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "lumen_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      lumen_tasks: {
        Row: {
          active: boolean
          created_at: string
          id: string
          kind: string
          reward: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      lumen_user_servers: {
        Row: {
          created_at: string
          id: string
          server_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          server_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          id?: string
          server_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumen_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "lumen_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      lumen_users: {
        Row: {
          balance: number
          base_rate: number
          created_at: string
          first_name: string | null
          games_played: number
          last_game_at: string | null
          last_task_ad_at: string | null
          mining_ends_at: string | null
          mining_started_at: string | null
          notified_on: string | null
          photo_url: string | null
          ref_count: number
          referrer_id: number | null
          tg_id: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number
          base_rate?: number
          created_at?: string
          first_name?: string | null
          games_played?: number
          last_game_at?: string | null
          last_task_ad_at?: string | null
          mining_ends_at?: string | null
          mining_started_at?: string | null
          notified_on?: string | null
          photo_url?: string | null
          ref_count?: number
          referrer_id?: number | null
          tg_id: number
          username?: string | null
        }
        Update: {
          balance?: number
          base_rate?: number
          created_at?: string
          first_name?: string | null
          games_played?: number
          last_game_at?: string | null
          last_task_ad_at?: string | null
          mining_ends_at?: string | null
          mining_started_at?: string | null
          notified_on?: string | null
          photo_url?: string | null
          ref_count?: number
          referrer_id?: number | null
          tg_id?: number
          username?: string | null
        }
        Relationships: []
      }
      lumen_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          status: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          status?: string
          tg_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          status?: string
          tg_id?: number
        }
        Relationships: []
      }
      lumi_ad_views: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          placement: string
          player_id: number
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          placement: string
          player_id: number
          zone_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          placement?: string
          player_id?: number
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_ad_views_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_channel_deliveries: {
        Row: {
          channel_id: number
          created_at: string
          day: string
          slot: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id: number
          created_at?: string
          day: string
          slot: number
          status?: string
          updated_at?: string
        }
        Update: {
          channel_id?: number
          created_at?: string
          day?: string
          slot?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_channel_deliveries_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "lumi_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_channel_referrals: {
        Row: {
          channel_id: number
          created_at: string
          player_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id: number
          created_at?: string
          player_id: number
          updated_at?: string
        }
        Update: {
          channel_id?: number
          created_at?: string
          player_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_channel_referrals_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "lumi_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lumi_channel_referrals_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_channels: {
        Row: {
          active: boolean
          created_at: string
          id: number
          member_count: number
          owner_id: number
          referral_code: string
          title: string
          updated_at: string
          username: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id: number
          member_count?: number
          owner_id: number
          referral_code?: string
          title: string
          updated_at?: string
          username: string
          verified_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: number
          member_count?: number
          owner_id?: number
          referral_code?: string
          title?: string
          updated_at?: string
          username?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_channels_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_game_runs: {
        Row: {
          finished_at: string | null
          game: string
          id: string
          player_id: number
          score: number | null
          seed: number
          started_at: string
        }
        ComputedFields: never
        Insert: {
          finished_at?: string | null
          game: string
          id?: string
          player_id: number
          score?: number | null
          seed?: number
          started_at?: string
        }
        Update: {
          finished_at?: string | null
          game?: string
          id?: string
          player_id?: number
          score?: number | null
          seed?: number
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_game_runs_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_payments: {
        Row: {
          created_at: string
          id: string
          kind: string
          player_id: number
          reference: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          player_id: number
          reference: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          player_id?: number
          reference?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "lumi_payments_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_players: {
        Row: {
          character_id: string
          created_at: string
          first_name: string
          id: number
          referrer_id: number | null
          state: NonNullable<Json>
          subscribed: boolean
          verified_at: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          character_id?: string
          created_at?: string
          first_name?: string
          id: number
          referrer_id?: number | null
          state?: NonNullable<Json>
          subscribed?: boolean
          verified_at?: string | null
          version?: number
        }
        Update: {
          character_id?: string
          created_at?: string
          first_name?: string
          id?: number
          referrer_id?: number | null
          state?: NonNullable<Json>
          subscribed?: boolean
          verified_at?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumi_players_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_post_deliveries: {
        Row: {
          chat_id: number
          created_at: string
          day: string
          status: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          day: string
          status?: string
        }
        Update: {
          chat_id?: number
          created_at?: string
          day?: string
          status?: string
        }
        Relationships: []
      }
      lumi_referral_rewards: {
        Row: {
          coins: number
          created_at: string
          referred_id: number
          referrer_id: number
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          referred_id: number
          referrer_id: number
        }
        Update: {
          coins?: number
          created_at?: string
          referred_id?: number
          referrer_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumi_referral_rewards_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lumi_referral_rewards_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      lumi_tasks: {
        Row: {
          created_at: string
          handle: string
          id: string
          image_url: string | null
          kind: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handle?: string
          id: string
          image_url?: string | null
          kind: string
          title: string
          url: string
        }
        Update: {
          created_at?: string
          handle?: string
          id?: string
          image_url?: string | null
          kind?: string
          title?: string
          url?: string
        }
        Relationships: []
      }
      lumi_telegram_roles: {
        Row: {
          role: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          role: string
          user_id: number
        }
        Update: {
          role?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "lumi_telegram_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "lumi_players"
            referencedColumns: ["id"]
          },
        ]
      }
      news_posts: {
        Row: {
          body: string
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: number
        }
        Update: {
          body?: string
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      nors_tasks: {
        Row: {
          created_at: string
          handle: string
          id: string
          kind: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handle?: string
          id: string
          kind?: string
          title: string
          url: string
        }
        Update: {
          created_at?: string
          handle?: string
          id?: string
          kind?: string
          title?: string
          url?: string
        }
        Relationships: []
      }
      notm_gifts: {
        Row: {
          amount: number
          claimed: boolean
          created_at: string
          id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed?: boolean
          created_at?: string
          id?: string
          user_id: number
        }
        Update: {
          amount?: number
          claimed?: boolean
          created_at?: string
          id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "notm_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "notm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      notm_payments: {
        Row: {
          amount_ton: number
          created_at: string
          id: string
          memo: string
          purpose: string
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_ton: number
          created_at?: string
          id?: string
          memo: string
          purpose: string
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          amount_ton?: number
          created_at?: string
          id?: string
          memo?: string
          purpose?: string
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "notm_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "notm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      notm_settings: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      notm_task_done: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "notm_task_done_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "notm_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notm_task_done_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "notm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      notm_task_managers: {
        Row: {
          created_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          username: string
        }
        Update: {
          created_at?: string
          username?: string
        }
        Relationships: []
      }
      notm_tasks: {
        Row: {
          active: boolean
          created_at: string
          id: string
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      notm_user_servers: {
        Row: {
          created_at: string
          id: string
          server_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          server_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          id?: string
          server_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "notm_user_servers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "notm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      notm_users: {
        Row: {
          ads_watched: number
          balance: number
          blocked: boolean
          created_at: string
          first_name: string | null
          id: number
          joined_community: boolean
          last_checkin: string | null
          last_game_at: string | null
          mining_started_at: string | null
          paid_gram: boolean
          photo_url: string | null
          ref_count: number
          referrer_id: number | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          ads_watched?: number
          balance?: number
          blocked?: boolean
          created_at?: string
          first_name?: string | null
          id: number
          joined_community?: boolean
          last_checkin?: string | null
          last_game_at?: string | null
          mining_started_at?: string | null
          paid_gram?: boolean
          photo_url?: string | null
          ref_count?: number
          referrer_id?: number | null
          username?: string | null
        }
        Update: {
          ads_watched?: number
          balance?: number
          blocked?: boolean
          created_at?: string
          first_name?: string | null
          id?: number
          joined_community?: boolean
          last_checkin?: string | null
          last_game_at?: string | null
          mining_started_at?: string | null
          paid_gram?: boolean
          photo_url?: string | null
          ref_count?: number
          referrer_id?: number | null
          username?: string | null
        }
        Relationships: []
      }
      notm_withdrawals: {
        Row: {
          amount: number
          created_at: string
          id: string
          status: string
          user_id: number
          wallet: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          status?: string
          user_id: number
          wallet: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          status?: string
          user_id?: number
          wallet?: string
        }
        Relationships: [
          {
            foreignKeyName: "notm_withdrawals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "notm_users"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_ad_views: {
        Row: {
          consumed: boolean
          created_at: string
          id: number
          kind: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          consumed?: boolean
          created_at?: string
          id?: number
          kind: string
          telegram_id: number
        }
        Update: {
          consumed?: boolean
          created_at?: string
          id?: number
          kind?: string
          telegram_id?: number
        }
        Relationships: []
      }
      orai_admins: {
        Row: {
          added_by: string | null
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      orai_broadcasts: {
        Row: {
          created_at: string
          cursor_id: number
          failed: number
          finished_at: string | null
          id: string
          kind: string
          payload: NonNullable<Json>
          sent: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor_id?: number
          failed?: number
          finished_at?: string | null
          id?: string
          kind: string
          payload?: NonNullable<Json>
          sent?: number
          status?: string
        }
        Update: {
          created_at?: string
          cursor_id?: number
          failed?: number
          finished_at?: string | null
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          sent?: number
          status?: string
        }
        Relationships: []
      }
      orai_game_sessions: {
        Row: {
          finished_at: string | null
          game: string
          id: string
          reward: number | null
          score: number | null
          started_at: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          finished_at?: string | null
          game: string
          id?: string
          reward?: number | null
          score?: number | null
          started_at?: string
          telegram_id: number
        }
        Update: {
          finished_at?: string | null
          game?: string
          id?: string
          reward?: number | null
          score?: number | null
          started_at?: string
          telegram_id?: number
        }
        Relationships: []
      }
      orai_gift_campaigns: {
        Row: {
          amount: number
          created_at: string
          expires_at: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expires_at?: string
          id?: string
          title?: string
        }
        Update: {
          amount?: number
          created_at?: string
          expires_at?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      orai_gift_claims: {
        Row: {
          campaign_id: string
          claimed_at: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          claimed_at?: string
          telegram_id: number
        }
        Update: {
          campaign_id?: string
          claimed_at?: string
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orai_gift_claims_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "orai_gift_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_jobs: {
        Row: {
          last_key: string | null
          locked_until: string | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          last_key?: string | null
          locked_until?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          last_key?: string | null
          locked_until?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      orai_news: {
        Row: {
          body: string | null
          created_at: string
          error: string | null
          id: string
          message_id: number | null
          slot: string | null
          status: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          error?: string | null
          id?: string
          message_id?: number | null
          slot?: string | null
          status?: string
          title?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          error?: string | null
          id?: string
          message_id?: number | null
          slot?: string | null
          status?: string
          title?: string | null
        }
        Relationships: []
      }
      orai_payments: {
        Row: {
          action: string
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          expires_at: string
          id: string
          memo: string
          ref_id: string | null
          status: string
          telegram_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          amount_nano: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          memo: string
          ref_id?: string | null
          status?: string
          telegram_id: number
          tx_hash?: string | null
        }
        Update: {
          action?: string
          amount_nano?: number
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          memo?: string
          ref_id?: string | null
          status?: string
          telegram_id?: number
          tx_hash?: string | null
        }
        Relationships: []
      }
      orai_server_ad_progress: {
        Row: {
          ads: number
          server_id: string
          telegram_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ads?: number
          server_id: string
          telegram_id: number
          updated_at?: string
        }
        Update: {
          ads?: number
          server_id?: string
          telegram_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orai_server_ad_progress_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "orai_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_servers: {
        Row: {
          active: boolean
          ads_required: number | null
          created_at: string
          duration_days: number
          id: string
          name: string
          price_ton: number
          rate_boost: number
          slug: string
          sort: number
          tagline: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          ads_required?: number | null
          created_at?: string
          duration_days?: number
          id?: string
          name: string
          price_ton: number
          rate_boost: number
          slug: string
          sort?: number
          tagline?: string
        }
        Update: {
          active?: boolean
          ads_required?: number | null
          created_at?: string
          duration_days?: number
          id?: string
          name?: string
          price_ton?: number
          rate_boost?: number
          slug?: string
          sort?: number
          tagline?: string
        }
        Relationships: []
      }
      orai_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      orai_task_claims: {
        Row: {
          completed_at: string | null
          started_at: string
          task_id: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          started_at?: string
          task_id: string
          telegram_id: number
        }
        Update: {
          completed_at?: string | null
          started_at?: string
          task_id?: string
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orai_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "orai_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          created_by: string | null
          description: string
          icon: string
          id: string
          kind: string
          reward: number
          reward_server_id: string | null
          sort: number
          target: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          icon?: string
          id?: string
          kind?: string
          reward?: number
          reward_server_id?: string | null
          sort?: number
          target?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          icon?: string
          id?: string
          kind?: string
          reward?: number
          reward_server_id?: string | null
          sort?: number
          target?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orai_tasks_reward_server_id_fkey"
            columns: ["reward_server_id"]
            isOneToOne: false
            referencedRelation: "orai_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_user_servers: {
        Row: {
          expires_at: string
          id: string
          payment_id: string | null
          purchased_at: string
          server_id: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          id?: string
          payment_id?: string | null
          purchased_at?: string
          server_id: string
          telegram_id: number
        }
        Update: {
          expires_at?: string
          id?: string
          payment_id?: string | null
          purchased_at?: string
          server_id?: string
          telegram_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orai_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "orai_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      orai_users: {
        Row: {
          ads_day: string | null
          ads_today: number
          ads_total: number
          balance: number
          bot_blocked: boolean
          bot_started: boolean
          created_at: string
          first_name: string | null
          language_code: string | null
          last_name: string | null
          last_seen_at: string
          mine_accrued: number
          mine_boosts: number
          mine_ends_at: string | null
          mine_rate: number
          mine_segment_at: string | null
          mine_started_at: string | null
          photo_url: string | null
          referrals_count: number
          referrer_id: number | null
          telegram_id: number
          total_mined: number
          total_withdrawn: number
          username: string | null
          withdraw_unlocked: boolean
        }
        ComputedFields: never
        Insert: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string | null
          language_code?: string | null
          last_name?: string | null
          last_seen_at?: string
          mine_accrued?: number
          mine_boosts?: number
          mine_ends_at?: string | null
          mine_rate?: number
          mine_segment_at?: string | null
          mine_started_at?: string | null
          photo_url?: string | null
          referrals_count?: number
          referrer_id?: number | null
          telegram_id: number
          total_mined?: number
          total_withdrawn?: number
          username?: string | null
          withdraw_unlocked?: boolean
        }
        Update: {
          ads_day?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          bot_blocked?: boolean
          bot_started?: boolean
          created_at?: string
          first_name?: string | null
          language_code?: string | null
          last_name?: string | null
          last_seen_at?: string
          mine_accrued?: number
          mine_boosts?: number
          mine_ends_at?: string | null
          mine_rate?: number
          mine_segment_at?: string | null
          mine_started_at?: string | null
          photo_url?: string | null
          referrals_count?: number
          referrer_id?: number | null
          telegram_id?: number
          total_mined?: number
          total_withdrawn?: number
          username?: string | null
          withdraw_unlocked?: boolean
        }
        Relationships: []
      }
      orai_withdrawals: {
        Row: {
          address: string
          amount: number
          attempts: number
          created_at: string
          error: string | null
          id: string
          processed_at: string | null
          seqno: number | null
          status: string
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          processed_at?: string | null
          seqno?: number | null
          status?: string
          telegram_id: number
        }
        Update: {
          address?: string
          amount?: number
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          processed_at?: string | null
          seqno?: number | null
          status?: string
          telegram_id?: number
        }
        Relationships: []
      }
      orange_ad_views: {
        Row: {
          created_at: string
          id: number
          purpose: string
          used: boolean
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          purpose: string
          used?: boolean
          user_id: number
        }
        Update: {
          created_at?: string
          id?: number
          purpose?: string
          used?: boolean
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_ad_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_admins: {
        Row: {
          added_by: string | null
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      orange_game_sessions: {
        Row: {
          doubled: boolean
          finished: boolean
          game: string
          id: string
          reward: number
          score: number
          started_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          doubled?: boolean
          finished?: boolean
          game: string
          id?: string
          reward?: number
          score?: number
          started_at?: string
          user_id: number
        }
        Update: {
          doubled?: boolean
          finished?: boolean
          game?: string
          id?: string
          reward?: number
          score?: number
          started_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_game_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_gifts: {
        Row: {
          amount: number
          claimed: boolean
          claimed_at: string | null
          created_at: string
          expires_at: string
          id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id: number
        }
        Update: {
          amount?: number
          claimed?: boolean
          claimed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_jobs: {
        Row: {
          created_at: string
          cursor_id: number
          done: boolean
          key: string
          kind: string
          sent: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor_id?: number
          done?: boolean
          key: string
          kind: string
          sent?: number
        }
        Update: {
          created_at?: string
          cursor_id?: number
          done?: boolean
          key?: string
          kind?: string
          sent?: number
        }
        Relationships: []
      }
      orange_news: {
        Row: {
          body: string
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: number
        }
        Update: {
          body?: string
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      orange_payments: {
        Row: {
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          id: string
          kind: string
          memo: string
          ref_id: string | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          kind?: string
          memo: string
          ref_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          amount_nano?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          kind?: string
          memo?: string
          ref_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_servers: {
        Row: {
          active: boolean
          color: string
          duration_days: number
          id: string
          name: string
          price_ton: number
          rate_per_hour: number
          sort: number
          tier: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color?: string
          duration_days?: number
          id: string
          name: string
          price_ton: number
          rate_per_hour: number
          sort?: number
          tier?: number
        }
        Update: {
          active?: boolean
          color?: string
          duration_days?: number
          id?: string
          name?: string
          price_ton?: number
          rate_per_hour?: number
          sort?: number
          tier?: number
        }
        Relationships: []
      }
      orange_task_claims: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "orange_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orange_task_claims_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          icon: string
          id: string
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string
          id?: string
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      orange_user_servers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          rate_per_hour?: number
          server_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "orange_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orange_user_servers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_users: {
        Row: {
          ads_date: string | null
          ads_today: number
          ads_total: number
          balance: number
          boost_until: string | null
          bot_blocked: boolean
          created_at: string
          daily_last: string | null
          daily_streak: number
          first_name: string | null
          games_date: string | null
          games_today: number
          last_ad_at: string | null
          last_seen: string
          mining_last_tick: string | null
          mining_pending: number
          mining_rate: number
          mining_started_at: string | null
          photo_url: string | null
          ref_count: number
          ref_earned: number
          referrer_id: number | null
          started_bot: boolean
          tg_id: number
          total_mined: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          boost_until?: string | null
          bot_blocked?: boolean
          created_at?: string
          daily_last?: string | null
          daily_streak?: number
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          last_ad_at?: string | null
          last_seen?: string
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          started_bot?: boolean
          tg_id: number
          total_mined?: number
          username?: string | null
        }
        Update: {
          ads_date?: string | null
          ads_today?: number
          ads_total?: number
          balance?: number
          boost_until?: string | null
          bot_blocked?: boolean
          created_at?: string
          daily_last?: string | null
          daily_streak?: number
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          last_ad_at?: string | null
          last_seen?: string
          mining_last_tick?: string | null
          mining_pending?: number
          mining_rate?: number
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          started_bot?: boolean
          tg_id?: number
          total_mined?: number
          username?: string | null
        }
        Relationships: []
      }
      orange_wallet_confirmations: {
        Row: {
          address: string
          confirmed_at: string
          payment_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          confirmed_at?: string
          payment_id: string
          user_id: number
        }
        Update: {
          address?: string
          confirmed_at?: string
          payment_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_wallet_confirmations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "orange_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orange_wallet_confirmations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      orange_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          note: string | null
          processed_at: string | null
          status: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          status?: string
          user_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          status?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "orange_withdrawals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "orange_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_ton: number
          confirmed_at: string | null
          created_at: string
          id: string
          memo: string
          server_id: string | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          amount_ton: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          memo: string
          server_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id: number
        }
        Update: {
          amount_ton?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          memo?: string
          server_id?: string | null
          status?: string
          tx_hash?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "payments_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      servers: {
        Row: {
          active: boolean
          duration_days: number
          id: string
          image: string
          max_supply: number | null
          name: string
          price_ton: number
          rate_per_hour: number
          sort: number
          tier: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          duration_days?: number
          id?: string
          image?: string
          max_supply?: number | null
          name: string
          price_ton: number
          rate_per_hour: number
          sort?: number
          tier?: number
        }
        Update: {
          active?: boolean
          duration_days?: number
          id?: string
          image?: string
          max_supply?: number | null
          name?: string
          price_ton?: number
          rate_per_hour?: number
          sort?: number
          tier?: number
        }
        Relationships: []
      }
      stone_admins: {
        Row: {
          created_at: string
          telegram_id: number
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          telegram_id: number
          username: string
        }
        Update: {
          created_at?: string
          telegram_id?: number
          username?: string
        }
        Relationships: []
      }
      stone_payments: {
        Row: {
          amount_ton: number
          boc: string | null
          created_at: string
          id: string
          item: string | null
          kind: string
          telegram_id: number | null
        }
        ComputedFields: never
        Insert: {
          amount_ton?: number
          boc?: string | null
          created_at?: string
          id?: string
          item?: string | null
          kind: string
          telegram_id?: number | null
        }
        Update: {
          amount_ton?: number
          boc?: string | null
          created_at?: string
          id?: string
          item?: string | null
          kind?: string
          telegram_id?: number | null
        }
        Relationships: []
      }
      stone_players: {
        Row: {
          created_at: string
          first_name: string
          referrer_id: number | null
          telegram_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_name?: string
          referrer_id?: number | null
          telegram_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_name?: string
          referrer_id?: number | null
          telegram_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stone_players_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "stone_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      stone_referral_rewards: {
        Row: {
          coin_price_usd: number | null
          created_at: string
          credited_at: string | null
          invitee_id: number
          inviter_id: number
          reward_usd: number
          stone_amount: number | null
          updated_at: string
          withdrawal_id: string
        }
        ComputedFields: never
        Insert: {
          coin_price_usd?: number | null
          created_at?: string
          credited_at?: string | null
          invitee_id: number
          inviter_id: number
          reward_usd?: number
          stone_amount?: number | null
          updated_at?: string
          withdrawal_id: string
        }
        Update: {
          coin_price_usd?: number | null
          created_at?: string
          credited_at?: string | null
          invitee_id?: number
          inviter_id?: number
          reward_usd?: number
          stone_amount?: number | null
          updated_at?: string
          withdrawal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stone_referral_rewards_invitee_id_fkey"
            columns: ["invitee_id"]
            isOneToOne: true
            referencedRelation: "stone_players"
            referencedColumns: ["telegram_id"]
          },
          {
            foreignKeyName: "stone_referral_rewards_inviter_id_fkey"
            columns: ["inviter_id"]
            isOneToOne: false
            referencedRelation: "stone_players"
            referencedColumns: ["telegram_id"]
          },
          {
            foreignKeyName: "stone_referral_rewards_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: true
            referencedRelation: "stone_verified_withdrawals"
            referencedColumns: ["id"]
          },
        ]
      }
      stone_tasks: {
        Row: {
          created_at: string
          handle: string
          id: string
          kind: string
          sort: number
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handle?: string
          id?: string
          kind?: string
          sort?: number
          title: string
          url: string
        }
        Update: {
          created_at?: string
          handle?: string
          id?: string
          kind?: string
          sort?: number
          title?: string
          url?: string
        }
        Relationships: []
      }
      stone_verified_withdrawals: {
        Row: {
          amount: number
          created_at: string
          currency: string
          destination: string
          id: string
          telegram_id: number
          transaction_hash: string
          updated_at: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency: string
          destination: string
          id?: string
          telegram_id: number
          transaction_hash: string
          updated_at?: string
          verified_at: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          destination?: string
          id?: string
          telegram_id?: number
          transaction_hash?: string
          updated_at?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stone_verified_withdrawals_telegram_id_fkey"
            columns: ["telegram_id"]
            isOneToOne: false
            referencedRelation: "stone_players"
            referencedColumns: ["telegram_id"]
          },
        ]
      }
      stone_welcome_rolls: {
        Row: {
          coins: number
          created_at: string
          face: number
          reward_usd: number
          telegram_id: number
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          face: number
          reward_usd: number
          telegram_id: number
        }
        Update: {
          coins?: number
          created_at?: string
          face?: number
          reward_usd?: number
          telegram_id?: number
        }
        Relationships: []
      }
      store_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: NonNullable<Json>
          name: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string | null
          source?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string | null
          source?: string
        }
        Relationships: []
      }
      store_orders: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          email: string
          id: string
          lead_id: string | null
          metadata: NonNullable<Json>
          status: string
          stripe_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          created_at?: string
          currency?: string
          email: string
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          status?: string
          stripe_session_id?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          email?: string
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          status?: string
          stripe_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_orders_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "store_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      task_completions: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "task_completions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_completions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          description: string | null
          icon: string
          id: string
          image: string | null
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          image?: string | null
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          image?: string | null
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          role: string
          user_id: string
        }
        Update: {
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      user_servers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          rate_per_hour: number
          server_id: string
          user_id: number
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          rate_per_hour?: number
          server_id?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_servers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      users: {
        Row: {
          ad_boost_until: string | null
          ads_date: string | null
          ads_today: number
          balance: number
          blocked: boolean
          created_at: string
          first_name: string | null
          games_date: string | null
          games_today: number
          last_seen: string
          mining_started_at: string | null
          photo_url: string | null
          ref_count: number
          ref_earned: number
          referrer_id: number | null
          started_bot: boolean
          tg_id: number
          total_mined: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          ad_boost_until?: string | null
          ads_date?: string | null
          ads_today?: number
          balance?: number
          blocked?: boolean
          created_at?: string
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          last_seen?: string
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          started_bot?: boolean
          tg_id: number
          total_mined?: number
          username?: string | null
        }
        Update: {
          ad_boost_until?: string | null
          ads_date?: string | null
          ads_today?: number
          balance?: number
          blocked?: boolean
          created_at?: string
          first_name?: string | null
          games_date?: string | null
          games_today?: number
          last_seen?: string
          mining_started_at?: string | null
          photo_url?: string | null
          ref_count?: number
          ref_earned?: number
          referrer_id?: number | null
          started_bot?: boolean
          tg_id?: number
          total_mined?: number
          username?: string | null
        }
        Relationships: []
      }
      wall_ad_views: {
        Row: {
          created_at: string
          id: number
          provider: string
          reward: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          provider?: string
          reward: number
          tg_id: number
        }
        Update: {
          created_at?: string
          id?: number
          provider?: string
          reward?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_ad_views_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_admins: {
        Row: {
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role: string
          username: string
        }
        Update: {
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      wall_airdrop_withdrawals: {
        Row: {
          address: string
          amount: number
          asset: string
          created_at: string
          destination: string
          exchange_uid: string | null
          id: string
          memo: string | null
          network: string
          request_key: string
          status: string
          tg_id: number
          tx_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          asset: string
          created_at?: string
          destination: string
          exchange_uid?: string | null
          id?: string
          memo?: string | null
          network: string
          request_key: string
          status?: string
          tg_id: number
          tx_hash?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          amount?: number
          asset?: string
          created_at?: string
          destination?: string
          exchange_uid?: string | null
          id?: string
          memo?: string | null
          network?: string
          request_key?: string
          status?: string
          tg_id?: number
          tx_hash?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_airdrop_withdrawals_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_anime: {
        Row: {
          balance: number
          claimed_at: string | null
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          balance?: number
          claimed_at?: string | null
          tg_id: number
        }
        Update: {
          balance?: number
          claimed_at?: string | null
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_anime_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_boss_hits: {
        Row: {
          created_at: string
          damage: number
          id: string
          squad_id: string
          tg_id: number
          updated_at: string
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          damage: number
          id?: string
          squad_id: string
          tg_id: number
          updated_at?: string
          week: string
        }
        Update: {
          created_at?: string
          damage?: number
          id?: string
          squad_id?: string
          tg_id?: number
          updated_at?: string
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_boss_hits_squad_id_week_fkey"
            columns: ["squad_id", "week"]
            isOneToOne: false
            referencedRelation: "wall_squad_bosses"
            referencedColumns: ["squad_id", "week"]
          },
          {
            foreignKeyName: "wall_boss_hits_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_cheat_warnings: {
        Row: {
          ads_removed: number
          created_at: string
          id: string
          points_removed: number
          reason: string
          squad_points_removed: number
          tg_id: number
          tournament_id: string | null
          updated_at: string
          warning_sent: boolean
        }
        ComputedFields: never
        Insert: {
          ads_removed?: number
          created_at?: string
          id?: string
          points_removed?: number
          reason?: string
          squad_points_removed?: number
          tg_id: number
          tournament_id?: string | null
          updated_at?: string
          warning_sent?: boolean
        }
        Update: {
          ads_removed?: number
          created_at?: string
          id?: string
          points_removed?: number
          reason?: string
          squad_points_removed?: number
          tg_id?: number
          tournament_id?: string | null
          updated_at?: string
          warning_sent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "wall_cheat_warnings_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
          {
            foreignKeyName: "wall_cheat_warnings_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "wall_tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_checkins: {
        Row: {
          created_at: string
          id: number
          reward: number
          streak_day: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          reward: number
          streak_day: number
          tg_id: number
        }
        Update: {
          created_at?: string
          id?: number
          reward?: number
          streak_day?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_checkins_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_contest_days: {
        Row: {
          day: string
          settled_at: string
        }
        ComputedFields: never
        Insert: {
          day: string
          settled_at?: string
        }
        Update: {
          day?: string
          settled_at?: string
        }
        Relationships: []
      }
      wall_contest_entries: {
        Row: {
          created_at: string
          day: string
          payment_id: string | null
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          payment_id?: string | null
          tg_id: number
        }
        Update: {
          created_at?: string
          day?: string
          payment_id?: string | null
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_contest_entries_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "wall_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_contest_entries_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_contest_payouts: {
        Row: {
          board: string
          created_at: string
          day: string
          prize: number
          rank: number
          score: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          board: string
          created_at?: string
          day: string
          prize: number
          rank: number
          score: number
          tg_id: number
        }
        Update: {
          board?: string
          created_at?: string
          day?: string
          prize?: number
          rank?: number
          score?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_contest_payouts_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_daily_reports: {
        Row: {
          adsgram_revenue_usd: number | null
          adsgram_views: number
          costs_usd: number | null
          created_at: string
          day: string
          monetag_revenue_usd: number | null
          monetag_views: number
          new_channels: number
          new_users: number
          paid_ton: number
          partner_earned_gram: number
          partner_users: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adsgram_revenue_usd?: number | null
          adsgram_views?: number
          costs_usd?: number | null
          created_at?: string
          day: string
          monetag_revenue_usd?: number | null
          monetag_views?: number
          new_channels?: number
          new_users?: number
          paid_ton?: number
          partner_earned_gram?: number
          partner_users?: number
          updated_at?: string
        }
        Update: {
          adsgram_revenue_usd?: number | null
          adsgram_views?: number
          costs_usd?: number | null
          created_at?: string
          day?: string
          monetag_revenue_usd?: number | null
          monetag_views?: number
          new_channels?: number
          new_users?: number
          paid_ton?: number
          partner_earned_gram?: number
          partner_users?: number
          updated_at?: string
        }
        Relationships: []
      }
      wall_energy: {
        Row: {
          created_at: string
          energy: number
          regenerated_at: string
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          energy?: number
          regenerated_at?: string
          tg_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          energy?: number
          regenerated_at?: string
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_energy_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_friend_duels: {
        Row: {
          avenged: boolean
          challenger: number
          created_at: string
          expires_at: string
          id: string
          opponent: number | null
          stake: number
          status: string
          updated_at: string
          winner: number | null
        }
        ComputedFields: never
        Insert: {
          avenged?: boolean
          challenger: number
          created_at?: string
          expires_at?: string
          id?: string
          opponent?: number | null
          stake?: number
          status?: string
          updated_at?: string
          winner?: number | null
        }
        Update: {
          avenged?: boolean
          challenger?: number
          created_at?: string
          expires_at?: string
          id?: string
          opponent?: number | null
          stake?: number
          status?: string
          updated_at?: string
          winner?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "wall_friend_duels_challenger_fkey"
            columns: ["challenger"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
          {
            foreignKeyName: "wall_friend_duels_opponent_fkey"
            columns: ["opponent"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
          {
            foreignKeyName: "wall_friend_duels_winner_fkey"
            columns: ["winner"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_game_ad_claims: {
        Row: {
          benefit: string
          created_at: string
          request_id: string
          result: NonNullable<Json>
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          benefit: string
          created_at?: string
          request_id: string
          result?: NonNullable<Json>
          tg_id: number
        }
        Update: {
          benefit?: string
          created_at?: string
          request_id?: string
          result?: NonNullable<Json>
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_game_ad_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_gift_claims: {
        Row: {
          created_at: string
          gift_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          gift_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_gift_claims_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "wall_gifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_gift_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_gifts: {
        Row: {
          amount: number
          created_at: string
          expires_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expires_at: string
          id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          expires_at?: string
          id?: string
        }
        Relationships: []
      }
      wall_growth_claims: {
        Row: {
          created_at: string
          kind: string
          request_id: string
          result: Json | null
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          kind: string
          request_id: string
          result?: Json | null
          tg_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          kind?: string
          request_id?: string
          result?: Json | null
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_growth_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_growth_state: {
        Row: {
          boost_until: string | null
          boss_strikes: number
          chest_at: string | null
          created_at: string
          notifications: boolean
          notified_at: string | null
          protection_until: string | null
          referral_milestones: number
          tg_id: number
          updated_at: string
          wallet_rewarded: boolean
        }
        ComputedFields: never
        Insert: {
          boost_until?: string | null
          boss_strikes?: number
          chest_at?: string | null
          created_at?: string
          notifications?: boolean
          notified_at?: string | null
          protection_until?: string | null
          referral_milestones?: number
          tg_id: number
          updated_at?: string
          wallet_rewarded?: boolean
        }
        Update: {
          boost_until?: string | null
          boss_strikes?: number
          chest_at?: string | null
          created_at?: string
          notifications?: boolean
          notified_at?: string | null
          protection_until?: string | null
          referral_milestones?: number
          tg_id?: number
          updated_at?: string
          wallet_rewarded?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "wall_growth_state_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_hero_levels: {
        Row: {
          hero: number
          level: number
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          hero: number
          level?: number
          tg_id: number
          updated_at?: string
        }
        Update: {
          hero?: number
          level?: number
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_hero_levels_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_hunt_keys: {
        Row: {
          day: string
          found_at: string | null
          found_by: number | null
          slot: number
          spot: number
        }
        ComputedFields: never
        Insert: {
          day: string
          found_at?: string | null
          found_by?: number | null
          slot: number
          spot: number
        }
        Update: {
          day?: string
          found_at?: string | null
          found_by?: number | null
          slot?: number
          spot?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_hunt_keys_found_by_fkey"
            columns: ["found_by"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_hunt_players: {
        Row: {
          bonus: number
          day: string
          tg_id: number
          used: number
        }
        ComputedFields: never
        Insert: {
          bonus?: number
          day: string
          tg_id: number
          used?: number
        }
        Update: {
          bonus?: number
          day?: string
          tg_id?: number
          used?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_hunt_players_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_hunt_searches: {
        Row: {
          created_at: string
          day: string
          found: boolean
          spot: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          found?: boolean
          spot: number
          tg_id: number
        }
        Update: {
          created_at?: string
          day?: string
          found?: boolean
          spot?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_hunt_searches_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_jobs: {
        Row: {
          locked_until: string
          name: string
        }
        ComputedFields: never
        Insert: {
          locked_until?: string
          name: string
        }
        Update: {
          locked_until?: string
          name?: string
        }
        Relationships: []
      }
      wall_mine_passes: {
        Row: {
          created_at: string
          pass_number: number
          payment_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          pass_number?: never
          payment_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          pass_number?: never
          payment_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_mine_passes_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "wall_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_mine_passes_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_nft_supply: {
        Row: {
          cap: number
          design: number
          reserved: number
        }
        ComputedFields: never
        Insert: {
          cap: number
          design: number
          reserved?: number
        }
        Update: {
          cap?: number
          design?: number
          reserved?: number
        }
        Relationships: []
      }
      wall_nfts: {
        Row: {
          created_at: string
          design: number
          payment_id: string
          serial: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design: number
          payment_id: string
          serial?: never
          tg_id: number
        }
        Update: {
          created_at?: string
          design?: number
          payment_id?: string
          serial?: never
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_nfts_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "wall_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_nfts_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_novel_progress: {
        Row: {
          ads_used: number
          bonus_plays: number
          chapter: number
          day: string
          hearts: number
          losses: number
          plays_used: number
          step: number
          story: NonNullable<Json>
          tg_id: number
          updated_at: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          ads_used?: number
          bonus_plays?: number
          chapter?: number
          day?: string
          hearts?: number
          losses?: number
          plays_used?: number
          step?: number
          story?: NonNullable<Json>
          tg_id: number
          updated_at?: string
          wins?: number
        }
        Update: {
          ads_used?: number
          bonus_plays?: number
          chapter?: number
          day?: string
          hearts?: number
          losses?: number
          plays_used?: number
          step?: number
          story?: NonNullable<Json>
          tg_id?: number
          updated_at?: string
          wins?: number
        }
        Relationships: []
      }
      wall_novel_runs: {
        Row: {
          coins: number
          created_at: string
          day: string
          ending: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          day?: string
          ending: string
          tg_id: number
        }
        Update: {
          coins?: number
          created_at?: string
          day?: string
          ending?: string
          tg_id?: number
        }
        Relationships: []
      }
      wall_partner_acquisitions: {
        Row: {
          channel_id: string
          created_at: string
          reward_gram: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          channel_id: string
          created_at?: string
          reward_gram?: number
          tg_id: number
        }
        Update: {
          channel_id?: string
          created_at?: string
          reward_gram?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_partner_acquisitions_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "wall_partner_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_partner_acquisitions_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_partner_channels: {
        Row: {
          balance_gram: number
          chat_id: number
          created_at: string
          earned_gram: number
          id: string
          joined_users: number
          last_post_at: string | null
          last_withdrawal_at: string | null
          owner_tg: number
          started_at: string
          status: string
          title: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          balance_gram?: number
          chat_id: number
          created_at?: string
          earned_gram?: number
          id?: string
          joined_users?: number
          last_post_at?: string | null
          last_withdrawal_at?: string | null
          owner_tg: number
          started_at?: string
          status?: string
          title: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          balance_gram?: number
          chat_id?: number
          created_at?: string
          earned_gram?: number
          id?: string
          joined_users?: number
          last_post_at?: string | null
          last_withdrawal_at?: string | null
          owner_tg?: number
          started_at?: string
          status?: string
          title?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wall_partner_channels_owner_tg_fkey"
            columns: ["owner_tg"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_partner_posts: {
        Row: {
          channel_id: string
          created_at: string
          message_id: number | null
          slot: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_id: string
          created_at?: string
          message_id?: number | null
          slot: string
          status?: string
          updated_at?: string
        }
        Update: {
          channel_id?: string
          created_at?: string
          message_id?: number | null
          slot?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_partner_posts_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "wall_partner_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_partner_withdrawals: {
        Row: {
          address: string
          amount_gram: number
          channel_id: string
          created_at: string
          id: string
          owner_tg: number
          reviewed_at: string | null
          status: string
          tx_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          amount_gram: number
          channel_id: string
          created_at?: string
          id?: string
          owner_tg: number
          reviewed_at?: string | null
          status?: string
          tx_hash?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          amount_gram?: number
          channel_id?: string
          created_at?: string
          id?: string
          owner_tg?: number
          reviewed_at?: string | null
          status?: string
          tx_hash?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_partner_withdrawals_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "wall_partner_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_partner_withdrawals_owner_tg_fkey"
            columns: ["owner_tg"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_payments: {
        Row: {
          amount_nano: number
          coins: number
          created_at: string
          id: string
          pack: string
          paid_at: string | null
          status: string
          tg_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_nano: number
          coins: number
          created_at?: string
          id?: string
          pack: string
          paid_at?: string | null
          status?: string
          tg_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_nano?: number
          coins?: number
          created_at?: string
          id?: string
          pack?: string
          paid_at?: string | null
          status?: string
          tg_id?: number
          tx_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wall_payments_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_raid_state: {
        Row: {
          created_at: string
          keys: number
          shields: number
          spins: number
          spins_at: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          keys?: number
          shields?: number
          spins?: number
          spins_at?: string
          tg_id: number
        }
        Update: {
          created_at?: string
          keys?: number
          shields?: number
          spins?: number
          spins_at?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_raid_state_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_raids: {
        Row: {
          amount: number
          attacker: number
          avenged: boolean
          blocked: boolean
          created_at: string
          id: number
          revenge: boolean
          victim: number
        }
        ComputedFields: never
        Insert: {
          amount?: number
          attacker: number
          avenged?: boolean
          blocked?: boolean
          created_at?: string
          id?: never
          revenge?: boolean
          victim: number
        }
        Update: {
          amount?: number
          attacker?: number
          avenged?: boolean
          blocked?: boolean
          created_at?: string
          id?: never
          revenge?: boolean
          victim?: number
        }
        Relationships: []
      }
      wall_squad_bosses: {
        Row: {
          created_at: string
          defeated_at: string | null
          hp: number
          squad_id: string
          updated_at: string
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          defeated_at?: string | null
          hp?: number
          squad_id: string
          updated_at?: string
          week: string
        }
        Update: {
          created_at?: string
          defeated_at?: string | null
          hp?: number
          squad_id?: string
          updated_at?: string
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_squad_bosses_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "wall_squads"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_squad_contributions: {
        Row: {
          created_at: string
          points: number
          squad_id: string
          tg_id: number
          updated_at: string
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          points?: number
          squad_id: string
          tg_id: number
          updated_at?: string
          week: string
        }
        Update: {
          created_at?: string
          points?: number
          squad_id?: string
          tg_id?: number
          updated_at?: string
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_squad_contributions_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "wall_squads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_squad_contributions_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_squad_members: {
        Row: {
          created_at: string
          squad_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          squad_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          squad_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_squad_members_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "wall_squads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_squad_members_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_squad_payouts: {
        Row: {
          amount: number
          created_at: string
          squad_id: string
          tg_id: number
          week: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          squad_id: string
          tg_id: number
          week: string
        }
        Update: {
          amount?: number
          created_at?: string
          squad_id?: string
          tg_id?: number
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_squad_payouts_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "wall_squads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_squad_payouts_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_squad_scores: {
        Row: {
          ads: number
          created_at: string
          points: number
          prize_gram: number
          rank: number | null
          referrals: number
          squad_id: string
          updated_at: string
          week: string
        }
        ComputedFields: never
        Insert: {
          ads?: number
          created_at?: string
          points?: number
          prize_gram?: number
          rank?: number | null
          referrals?: number
          squad_id: string
          updated_at?: string
          week: string
        }
        Update: {
          ads?: number
          created_at?: string
          points?: number
          prize_gram?: number
          rank?: number | null
          referrals?: number
          squad_id?: string
          updated_at?: string
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_squad_scores_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "wall_squads"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_squad_weeks: {
        Row: {
          created_at: string
          prize_pool: number
          settled_at: string
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          prize_pool?: number
          settled_at?: string
          week: string
        }
        Update: {
          created_at?: string
          prize_pool?: number
          settled_at?: string
          week?: string
        }
        Relationships: []
      }
      wall_squads: {
        Row: {
          captain: number
          created_at: string
          emblem: string
          id: string
          member_count: number
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          captain: number
          created_at?: string
          emblem?: string
          id?: string
          member_count?: number
          name: string
          updated_at?: string
        }
        Update: {
          captain?: number
          created_at?: string
          emblem?: string
          id?: string
          member_count?: number
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_squads_captain_fkey"
            columns: ["captain"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_story_attempts: {
        Row: {
          chapter: number
          day: string
          hint_used: boolean
          letters_shown: number
          solved: boolean
          solved_at: string | null
          solved_rank: number | null
          tg_id: number
          tries: number
        }
        ComputedFields: never
        Insert: {
          chapter: number
          day: string
          hint_used?: boolean
          letters_shown?: number
          solved?: boolean
          solved_at?: string | null
          solved_rank?: number | null
          tg_id: number
          tries?: number
        }
        Update: {
          chapter?: number
          day?: string
          hint_used?: boolean
          letters_shown?: number
          solved?: boolean
          solved_at?: string | null
          solved_rank?: number | null
          tg_id?: number
          tries?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_story_attempts_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_story_chapters: {
        Row: {
          answer_norm: string
          hint: string
          id: number
          image_key: string
          reward: number
          riddle: string
          story: string
          title: string
        }
        ComputedFields: never
        Insert: {
          answer_norm: string
          hint: string
          id: number
          image_key: string
          reward?: number
          riddle: string
          story: string
          title: string
        }
        Update: {
          answer_norm?: string
          hint?: string
          id?: number
          image_key?: string
          reward?: number
          riddle?: string
          story?: string
          title?: string
        }
        Relationships: []
      }
      wall_story_state: {
        Row: {
          blades: number
          created_at: string
          extra_tries: number
          hints: number
          letters: number
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          blades?: number
          created_at?: string
          extra_tries?: number
          hints?: number
          letters?: number
          tg_id: number
        }
        Update: {
          blades?: number
          created_at?: string
          extra_tries?: number
          hints?: number
          letters?: number
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_story_state_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: true
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_task_progress: {
        Row: {
          claims_count: number
          last_claimed_at: string | null
          started_at: string | null
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          claims_count?: number
          last_claimed_at?: string | null
          started_at?: string | null
          task_id: string
          tg_id: number
        }
        Update: {
          claims_count?: number
          last_claimed_at?: string | null
          started_at?: string | null
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_task_progress_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "wall_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wall_task_progress_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      wall_tasks: {
        Row: {
          active: boolean
          category: string
          chat_id: string | null
          claims_done: number
          cooldown_hours: number | null
          created_at: string
          creator_tg_id: number | null
          emoji: string
          id: string
          kind: string
          max_claims: number | null
          payment_id: string | null
          required: number
          reward: number
          sort: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string
          chat_id?: string | null
          claims_done?: number
          cooldown_hours?: number | null
          created_at?: string
          creator_tg_id?: number | null
          emoji?: string
          id?: string
          kind?: string
          max_claims?: number | null
          payment_id?: string | null
          required?: number
          reward?: number
          sort?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          category?: string
          chat_id?: string | null
          claims_done?: number
          cooldown_hours?: number | null
          created_at?: string
          creator_tg_id?: number | null
          emoji?: string
          id?: string
          kind?: string
          max_claims?: number | null
          payment_id?: string | null
          required?: number
          reward?: number
          sort?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wall_tasks_creator_tg_id_fkey"
            columns: ["creator_tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
          {
            foreignKeyName: "wall_tasks_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "wall_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_tournament_entries: {
        Row: {
          ads_count: number
          final_rank: number | null
          points: number
          prize_gram: number
          referrals_count: number
          tg_id: number
          tournament_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ads_count?: number
          final_rank?: number | null
          points?: number
          prize_gram?: number
          referrals_count?: number
          tg_id: number
          tournament_id: string
          updated_at?: string
        }
        Update: {
          ads_count?: number
          final_rank?: number | null
          points?: number
          prize_gram?: number
          referrals_count?: number
          tg_id?: number
          tournament_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wall_tournament_entries_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
          {
            foreignKeyName: "wall_tournament_entries_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "wall_tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      wall_tournaments: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          prize_pool: number
          round_number: number
          settled_at: string | null
          starts_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string
          id?: string
          prize_pool?: number
          round_number: number
          settled_at?: string | null
          starts_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          prize_pool?: number
          round_number?: number
          settled_at?: string | null
          starts_at?: string
          status?: string
        }
        Relationships: []
      }
      wall_users: {
        Row: {
          balance: number
          bot_blocked: boolean
          checkin_streak: number
          created_at: string
          first_name: string
          gram_balance: number
          language_code: string | null
          last_checkin_at: string | null
          last_seen_at: string
          mined_at: string
          notified_slot: string | null
          photo_url: string | null
          ref_rewarded_at: string | null
          ref_tournament_rewarded_at: string | null
          referrer_id: number | null
          tg_id: number
          total_level: number
          username: string | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number
          bot_blocked?: boolean
          checkin_streak?: number
          created_at?: string
          first_name?: string
          gram_balance?: number
          language_code?: string | null
          last_checkin_at?: string | null
          last_seen_at?: string
          mined_at?: string
          notified_slot?: string | null
          photo_url?: string | null
          ref_rewarded_at?: string | null
          ref_tournament_rewarded_at?: string | null
          referrer_id?: number | null
          tg_id: number
          total_level?: number
          username?: string | null
          wallet_address?: string | null
        }
        Update: {
          balance?: number
          bot_blocked?: boolean
          checkin_streak?: number
          created_at?: string
          first_name?: string
          gram_balance?: number
          language_code?: string | null
          last_checkin_at?: string | null
          last_seen_at?: string
          mined_at?: string
          notified_slot?: string | null
          photo_url?: string | null
          ref_rewarded_at?: string | null
          ref_tournament_rewarded_at?: string | null
          referrer_id?: number | null
          tg_id?: number
          total_level?: number
          username?: string | null
          wallet_address?: string | null
        }
        Relationships: []
      }
      wall_vault: {
        Row: {
          id: number
          last_win: number | null
          last_win_at: string | null
          last_winner: number | null
          pot: number
        }
        ComputedFields: never
        Insert: {
          id?: number
          last_win?: number | null
          last_win_at?: string | null
          last_winner?: number | null
          pot?: number
        }
        Update: {
          id?: number
          last_win?: number | null
          last_win_at?: string | null
          last_winner?: number | null
          pot?: number
        }
        Relationships: []
      }
      wall_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          status: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          status?: string
          tg_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          status?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wall_withdrawals_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "wall_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          id: string
          status: string
          tx_note: string | null
          user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          id?: string
          status?: string
          tx_note?: string | null
          user_id: number
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          id?: string
          status?: string
          tx_note?: string | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "withdrawals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      zro_admins: {
        Row: {
          created_at: string
          role: string
          tg_id: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role?: string
          tg_id: number
          username?: string | null
        }
        Update: {
          created_at?: string
          role?: string
          tg_id?: number
          username?: string | null
        }
        Relationships: []
      }
      zro_draw_entries: {
        Row: {
          created_at: string
          draw_day: string
          id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draw_day?: string
          id?: string
          tg_id: number
        }
        Update: {
          created_at?: string
          draw_day?: string
          id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "zro_draw_entries_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "zro_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      zro_payments: {
        Row: {
          amount: number
          created_at: string
          kind: string
          memo: string
          ref: string | null
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          kind: string
          memo: string
          ref?: string | null
          tg_id: number
        }
        Update: {
          amount?: number
          created_at?: string
          kind?: string
          memo?: string
          ref?: string | null
          tg_id?: number
        }
        Relationships: []
      }
      zro_season_claims: {
        Row: {
          created_at: string
          tg_id: number
          tier: number
          track: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          tg_id: number
          tier: number
          track: string
        }
        Update: {
          created_at?: string
          tg_id?: number
          tier?: number
          track?: string
        }
        Relationships: [
          {
            foreignKeyName: "zro_season_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "zro_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      zro_task_claims: {
        Row: {
          created_at: string
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          task_id: string
          tg_id: number
        }
        Update: {
          created_at?: string
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "zro_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "zro_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zro_task_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "zro_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      zro_tasks: {
        Row: {
          active: boolean
          chat_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          owner_tg: number | null
          pay_memo: string | null
          reward_energy: number
          sort: number
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          owner_tg?: number | null
          pay_memo?: string | null
          reward_energy?: number
          sort?: number
          title: string
          url: string
        }
        Update: {
          active?: boolean
          chat_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          owner_tg?: number | null
          pay_memo?: string | null
          reward_energy?: number
          sort?: number
          title?: string
          url?: string
        }
        Relationships: []
      }
      zro_users: {
        Row: {
          ads_watched: number
          created_at: string
          energy: number
          first_name: string | null
          game_day: string | null
          game_id: string | null
          game_minutes_today: number
          game_started_at: string | null
          gram: number
          last_ad_at: string | null
          last_daily: string | null
          last_share: string | null
          photo_url: string | null
          position: number
          premium: boolean
          ref_by: number | null
          regen_from: string
          spins: number
          tg_id: number
          updated_at: string
          username: string | null
          verified: boolean
          wallet_address: string | null
          xp: number
          zro: number
        }
        ComputedFields: never
        Insert: {
          ads_watched?: number
          created_at?: string
          energy?: number
          first_name?: string | null
          game_day?: string | null
          game_id?: string | null
          game_minutes_today?: number
          game_started_at?: string | null
          gram?: number
          last_ad_at?: string | null
          last_daily?: string | null
          last_share?: string | null
          photo_url?: string | null
          position?: number
          premium?: boolean
          ref_by?: number | null
          regen_from?: string
          spins?: number
          tg_id: number
          updated_at?: string
          username?: string | null
          verified?: boolean
          wallet_address?: string | null
          xp?: number
          zro?: number
        }
        Update: {
          ads_watched?: number
          created_at?: string
          energy?: number
          first_name?: string | null
          game_day?: string | null
          game_id?: string | null
          game_minutes_today?: number
          game_started_at?: string | null
          gram?: number
          last_ad_at?: string | null
          last_daily?: string | null
          last_share?: string | null
          photo_url?: string | null
          position?: number
          premium?: boolean
          ref_by?: number | null
          regen_from?: string
          spins?: number
          tg_id?: number
          updated_at?: string
          username?: string | null
          verified?: boolean
          wallet_address?: string | null
          xp?: number
          zro?: number
        }
        Relationships: []
      }
      zro_withdrawals: {
        Row: {
          address: string
          amount: number
          coin: string
          created_at: string
          id: string
          status: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          coin: string
          created_at?: string
          id?: string
          status?: string
          tg_id: number
        }
        Update: {
          address?: string
          amount?: number
          coin?: string
          created_at?: string
          id?: string
          status?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "zro_withdrawals_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "zro_users"
            referencedColumns: ["tg_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_balance: { Args: { _amount: number; _uid: number }; Returns: number }
      airdrop_confirm_reward: {
        Args: { _external: string; _id: string }
        Returns: number
      }
      anime_airdrop_broadcast_lock: {
        Args: { p_campaign: string }
        Returns: boolean
      }
      anime_airdrop_claim_task: {
        Args: { p_price: number; p_task: string; p_tg: number }
        Returns: Json
      }
      ceyo_character_spin: {
        Args: { p_player: number; p_reward: number }
        Returns: Json
      }
      ceyo_claim_pass: { Args: { p_player: number }; Returns: boolean }
      ceyo_referral_spin: {
        Args: { p_player: number; p_reward: number }
        Returns: Json
      }
      ceyo_settle_order: {
        Args: {
          p_hash: string
          p_order: string
          p_player: number
          p_reward: number
        }
        Returns: Json
      }
      ceyo_v2_character_spin: {
        Args: { p_player: number; p_reward: number }
        Returns: Json
      }
      ceyo_v2_claim_pass: { Args: { p_player: number }; Returns: boolean }
      ceyo_v2_confirm_ad: { Args: { p_view: string }; Returns: boolean }
      ceyo_v2_contest_rankings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      ceyo_v2_credit_referrals: {
        Args: { p_coin_price: number; p_referrer: number }
        Returns: number
      }
      ceyo_v2_finish_game: {
        Args: {
          p_id: number
          p_run: string
          p_score: number
          p_state: Json
          p_version: number
        }
        Returns: boolean
      }
      ceyo_v2_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      ceyo_v2_referral_spin: {
        Args: { p_player: number; p_reward: number }
        Returns: Json
      }
      ceyo_v2_save_state: {
        Args: { p_id: number; p_state: Json; p_version: number }
        Returns: boolean
      }
      ceyo_v2_settle_order: {
        Args: {
          p_hash: string
          p_order: string
          p_player: number
          p_reward: number
        }
        Returns: Json
      }
      clau_claim_gift: { Args: { _gift: string; _tg: number }; Returns: number }
      clau_claim_job: {
        Args: { _every_seconds: number; _key: string }
        Returns: boolean
      }
      clau_credit: {
        Args: { _amount: number; _mined?: boolean; _tg: number }
        Returns: number
      }
      clau_debit: { Args: { _amount: number; _tg: number }; Returns: boolean }
      clau_lock_broadcast: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          cursor: number
          done: boolean
          failed: number
          gift_id: string | null
          id: string
          key: string
          kind: string
          locked_until: string | null
          photo_url: string | null
          sent: number
          text: string
        }[]
        SetofOptions: {
          from: "*"
          to: "clau_broadcasts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      gama_claim_gift: { Args: { _gid: string; _uid: number }; Returns: number }
      gama_claim_task: {
        Args: { _task_id: string; _uid: number }
        Returns: number
      }
      gama_confirm_payment: {
        Args: { _pid: string; _tx: string }
        Returns: Json
      }
      gama_game_finish: {
        Args: { _score: number; _sid: string; _uid: number }
        Returns: number
      }
      gama_game_start: {
        Args: { _game: string; _uid: number }
        Returns: string
      }
      gama_mining_boost: { Args: { _uid: number }; Returns: number }
      gama_mining_claim: { Args: { _uid: number }; Returns: number }
      gama_mining_start: { Args: { _uid: number }; Returns: undefined }
      gama_post_lock: { Args: { _key: string }; Returns: boolean }
      gama_rate: { Args: { _uid: number }; Returns: number }
      gama_record_ad: {
        Args: { _purpose: string; _uid: number }
        Returns: undefined
      }
      gama_register: {
        Args: {
          _first: string
          _from_bot: boolean
          _photo: string
          _ref: number
          _uid: number
          _username: string
        }
        Returns: boolean
      }
      gama_session_hours: { Args: Record<PropertyKey, never>; Returns: number }
      gama_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      gama_tick: { Args: { _uid: number }; Returns: undefined }
      gama_watch_ad: { Args: { _uid: number }; Returns: number }
      gama_withdraw: {
        Args: { _address: string; _amount: number; _uid: number }
        Returns: string
      }
      gama_withdraw_process: {
        Args: { _note: string; _status: string; _wid: string }
        Returns: number
      }
      gemston_referral_summary: {
        Args: { p_coin_price?: number; p_id: number }
        Returns: Json
      }
      gemston_register: {
        Args: { p_first: string; p_id: number; p_referrer?: number }
        Returns: undefined
      }
      gm_admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      gm_buy_with_balance: {
        Args: { p_cap_hours: number; p_server: number; p_user: number }
        Returns: string
      }
      gm_claim_challenge: {
        Args: {
          p_ads: number
          p_level: number
          p_reward: number
          p_user: number
        }
        Returns: number
      }
      gm_claim_free_server: {
        Args: { p_cap_hours: number; p_server: number; p_user: number }
        Returns: string
      }
      gm_claim_gift: {
        Args: { p_gift: string; p_user: number }
        Returns: number
      }
      gm_complete_task: {
        Args: { p_task: string; p_user: number; p_verified: boolean }
        Returns: number
      }
      gm_confirm_payment: {
        Args: {
          p_cap_hours: number
          p_intent: string
          p_ref_pct: number
          p_sender: string
          p_tx: string
        }
        Returns: Json
      }
      gm_grant_server: {
        Args: {
          p_cap_hours: number
          p_server: number
          p_source: string
          p_user: number
        }
        Returns: string
      }
      gm_process_withdrawal: {
        Args: {
          p_admin: number
          p_id: string
          p_note: string
          p_paid: boolean
          p_tx: string
        }
        Returns: Json
      }
      gm_record_ad: {
        Args: {
          p_daily_cap: number
          p_min_secs: number
          p_reward: number
          p_user: number
        }
        Returns: Json
      }
      gm_register_user: {
        Args: {
          p_first: string
          p_from_bot: boolean
          p_id: number
          p_lang: string
          p_last: string
          p_photo: string
          p_ref: number
          p_ref_bonus: number
          p_username: string
        }
        Returns: Json
      }
      gm_request_withdrawal: {
        Args: {
          p_address: string
          p_ads_req: number
          p_amount: number
          p_min: number
          p_refs_req: number
          p_user: number
        }
        Returns: string
      }
      gm_settle_mining: {
        Args: { p_cap_hours: number; p_user: number }
        Returns: number
      }
      grm_claim_free_server: {
        Args: { p_server: number; p_user: number }
        Returns: string
      }
      grm_claim_gift: {
        Args: { p_gift: string; p_user: number }
        Returns: number
      }
      grm_claim_mining: {
        Args: { p_cap_hours: number; p_ref_pct: number; p_user: number }
        Returns: number
      }
      grm_claim_payout: { Args: { p_id: string }; Returns: boolean }
      grm_complete_task: {
        Args: { p_task: string; p_user: number; p_verified: boolean }
        Returns: number
      }
      grm_confirm_payment: {
        Args: {
          p_friend_bonus: number
          p_id: string
          p_ref_bonus: number
          p_ref_pct: number
          p_sender: string
          p_tx: string
        }
        Returns: Json
      }
      grm_grant_server: {
        Args: { p_server: number; p_source: string; p_user: number }
        Returns: string
      }
      grm_lock: { Args: { p_key: string; p_seconds: number }; Returns: boolean }
      grm_pending: {
        Args: { p_cap_hours: number; p_user: number }
        Returns: number
      }
      grm_process_withdrawal: {
        Args: {
          p_admin: number
          p_id: string
          p_note: string
          p_paid: boolean
          p_tx: string
        }
        Returns: Json
      }
      grm_record_ad: {
        Args: {
          p_daily_cap: number
          p_min_secs: number
          p_reward: number
          p_user: number
        }
        Returns: Json
      }
      grm_register: {
        Args: {
          p_first: string
          p_from_bot: boolean
          p_id: number
          p_lang: string
          p_photo: string
          p_ref: number
          p_username: string
        }
        Returns: Json
      }
      grm_request_withdrawal: {
        Args: {
          p_address: string
          p_ads_req: number
          p_amount: number
          p_min: number
          p_refs_req: number
          p_user: number
        }
        Returns: string
      }
      grm_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      lumi_confirm_ad: { Args: { p_view: string }; Returns: boolean }
      lumi_contest_rankings: { Args: Record<PropertyKey, never>; Returns: Json }
      lumi_credit_referrals: {
        Args: { p_coin_price: number; p_referrer: number }
        Returns: number
      }
      lumi_finish_game: {
        Args: {
          p_id: number
          p_run: string
          p_score: number
          p_state: Json
          p_version: number
        }
        Returns: boolean
      }
      lumi_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      lumi_save_state: {
        Args: { p_id: number; p_state: Json; p_version: number }
        Returns: boolean
      }
      orai_claim_gift: { Args: { _cid: string; _tid: number }; Returns: number }
      orai_claim_job: {
        Args: { _key: string; _name: string }
        Returns: boolean
      }
      orai_claim_mining: {
        Args: { _ref_share: number; _tid: number }
        Returns: number
      }
      orai_complete_task: {
        Args: { _task: string; _tid: number }
        Returns: number
      }
      orai_consume_ad: {
        Args: {
          _id: number
          _kind: string
          _max_age_seconds: number
          _tid: number
        }
        Returns: boolean
      }
      orai_credit: {
        Args: { _amount: number; _mined?: boolean; _tid: number }
        Returns: number
      }
      orai_rebase_mining: {
        Args: { _add_boost?: number; _new_rate: number; _tid: number }
        Returns: undefined
      }
      orai_record_ad: {
        Args: {
          _cap: number
          _gap_seconds: number
          _kind: string
          _reward: number
          _tid: number
        }
        Returns: number
      }
      orai_refund_withdrawal: {
        Args: { _error: string; _status: string; _wid: string }
        Returns: boolean
      }
      orai_register_user: {
        Args: {
          _bonus: number
          _first: string
          _from_bot: boolean
          _lang: string
          _last: string
          _photo: string
          _ref: number
          _tid: number
          _username: string
        }
        Returns: Json
      }
      orai_request_withdrawal: {
        Args: { _address: string; _amount: number; _tid: number }
        Returns: string
      }
      orai_server_ad_step: {
        Args: { _need: number; _server: string; _tid: number }
        Returns: number
      }
      orai_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      orai_try_lock: {
        Args: { _name: string; _seconds: number }
        Returns: boolean
      }
      orai_unlock: { Args: { _name: string }; Returns: undefined }
      orange_add_balance: {
        Args: { _amount: number; _uid: number }
        Returns: number
      }
      orange_base_rate: { Args: Record<PropertyKey, never>; Returns: number }
      orange_claim_gift: {
        Args: { _gid: string; _uid: number }
        Returns: number
      }
      orange_claim_task: {
        Args: { _task_id: string; _uid: number }
        Returns: number
      }
      orange_confirm_payment: {
        Args: { _pid: string; _tx: string }
        Returns: Json
      }
      orange_daily_checkin: { Args: { _uid: number }; Returns: Json }
      orange_game_double: {
        Args: { _ad_id: number; _sid: string; _uid: number }
        Returns: number
      }
      orange_game_finish: {
        Args: { _reward: number; _score: number; _sid: string; _uid: number }
        Returns: number
      }
      orange_game_start: {
        Args: { _ad_id: number; _game: string; _uid: number }
        Returns: string
      }
      orange_mining_boost: {
        Args: { _ad_id: number; _uid: number }
        Returns: string
      }
      orange_mining_claim: { Args: { _uid: number }; Returns: number }
      orange_mining_start: {
        Args: { _ad_id: number; _uid: number }
        Returns: undefined
      }
      orange_rate: { Args: { _uid: number }; Returns: number }
      orange_record_ad: {
        Args: { _purpose: string; _uid: number }
        Returns: number
      }
      orange_register: {
        Args: {
          _first: string
          _from_bot: boolean
          _photo: string
          _ref: number
          _uid: number
          _username: string
        }
        Returns: boolean
      }
      orange_session_hours: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      orange_tick: { Args: { _uid: number }; Returns: undefined }
      orange_use_ad: {
        Args: { _ad_id: number; _purpose: string; _uid: number }
        Returns: boolean
      }
      orange_wallet_fee_nano: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      orange_wallet_payment: {
        Args: { _address: string; _uid: number }
        Returns: {
          amount_nano: number
          confirmed_at: string | null
          created_at: string
          id: string
          kind: string
          memo: string
          ref_id: string | null
          status: string
          tx_hash: string | null
          user_id: number
        }
        SetofOptions: {
          from: "*"
          to: "orange_payments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      orange_withdraw: {
        Args: { _address: string; _amount: number; _uid: number }
        Returns: string
      }
      orange_withdraw_process: {
        Args: { _note: string; _status: string; _wid: string }
        Returns: undefined
      }
      stone_referral_summary: {
        Args: { p_coin_price?: number; p_id: number }
        Returns: Json
      }
      stone_register: {
        Args: { p_first: string; p_id: number; p_referrer?: number }
        Returns: undefined
      }
      wall_ad_reward: { Args: { _tg: number }; Returns: number }
      wall_ad_reward_v2: {
        Args: { _provider?: string; _tg: number }
        Returns: number
      }
      wall_add_tournament_points: {
        Args: {
          _is_ad?: boolean
          _is_ref?: boolean
          _points: number
          _tg: number
        }
        Returns: string
      }
      wall_airdrop_withdraw: {
        Args: {
          _address: string
          _amount: number
          _asset: string
          _destination: string
          _key: string
          _memo: string
          _tg: number
          _uid: string
        }
        Returns: string
      }
      wall_anime_claim: { Args: { _tg: number }; Returns: number }
      wall_anime_withdraw: {
        Args: { _address: string; _amount: number; _tg: number }
        Returns: string
      }
      wall_claim_gift: { Args: { _gift: string; _tg: number }; Returns: number }
      wall_claim_task: {
        Args: { _task: string; _tg: number; _verified: boolean }
        Returns: number
      }
      wall_confirm_payment: {
        Args: { _id: string; _tx: string }
        Returns: number
      }
      wall_contest_join: { Args: { _id: string; _tx: string }; Returns: string }
      wall_contest_scores: {
        Args: { _day: string }
        Returns: {
          ads: number
          first_name: string
          joined_at: string
          photo_url: string
          refs: number
          tg_id: number
          username: string
        }[]
      }
      wall_contest_settle: { Args: { _day: string }; Returns: undefined }
      wall_daily_checkin: { Args: { _tg: number }; Returns: Json }
      wall_disqualify_cheater: {
        Args: { _reason?: string; _tg: number }
        Returns: Json
      }
      wall_energy_load: {
        Args: { _tg: number }
        Returns: {
          created_at: string
          energy: number
          regenerated_at: string
          tg_id: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "wall_energy"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      wall_energy_spend: { Args: { _tg: number }; Returns: undefined }
      wall_ensure_active_tournament: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      wall_ensure_heroes: { Args: { _tg: number }; Returns: undefined }
      wall_game_ad: {
        Args: {
          _benefit: string
          _provider: string
          _request: string
          _tg: number
        }
        Returns: Json
      }
      wall_game_collect: { Args: { _tg: number }; Returns: number }
      wall_game_spin: {
        Args: { _revenge?: number; _tg: number }
        Returns: Json
      }
      wall_generate_daily_report: {
        Args: { _day?: string }
        Returns: undefined
      }
      wall_growth_action: {
        Args: {
          _action: string
          _provider?: string
          _request: string
          _target?: string
          _tg: number
        }
        Returns: Json
      }
      wall_growth_load: {
        Args: { _invite?: string; _tg: number }
        Returns: Json
      }
      wall_growth_save_wallet: {
        Args: { _address: string; _tg: number }
        Returns: Json
      }
      wall_hero_cost: {
        Args: { _hero: number; _level: number }
        Returns: number
      }
      wall_hero_rate: {
        Args: { _hero: number; _level: number }
        Returns: number
      }
      wall_hunt_bonus: { Args: { _tg: number }; Returns: number }
      wall_hunt_ensure: { Args: { _day: string }; Returns: undefined }
      wall_hunt_search: { Args: { _spot: number; _tg: number }; Returns: Json }
      wall_job_lock: {
        Args: { _name: string; _seconds: number }
        Returns: boolean
      }
      wall_mining_claim: { Args: { _tg: number }; Returns: number }
      wall_mining_rate: { Args: { _tg: number }; Returns: number }
      wall_nft_pick: { Args: { _r: number }; Returns: number }
      wall_nft_remaining: {
        Args: Record<PropertyKey, never>
        Returns: {
          cap: number
          design: number
          remaining: number
        }[]
      }
      wall_nft_roll: { Args: { _r: number }; Returns: number }
      wall_novel_ad: { Args: { _tg: number }; Returns: Json }
      wall_novel_finish: {
        Args: { _ending: string; _tg: number }
        Returns: Json
      }
      wall_novel_play: { Args: { _risk: string; _tg: number }; Returns: Json }
      wall_novel_row: {
        Args: { _tg: number }
        Returns: {
          ads_used: number
          bonus_plays: number
          chapter: number
          day: string
          hearts: number
          losses: number
          plays_used: number
          step: number
          story: NonNullable<Json>
          tg_id: number
          updated_at: string
          wins: number
        }
        SetofOptions: {
          from: "*"
          to: "wall_novel_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      wall_partner_claim_post: {
        Args: { _channel: string; _slot: string }
        Returns: boolean
      }
      wall_partner_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      wall_partner_register: {
        Args: { _chat: number; _tg: number; _title: string; _username?: string }
        Returns: string
      }
      wall_partner_review_withdrawal: {
        Args: { _id: string; _paid: boolean; _tx?: string }
        Returns: undefined
      }
      wall_partner_upsert_user: {
        Args: {
          _channel?: string
          _first: string
          _photo: string
          _ref: number
          _tg: number
          _username: string
        }
        Returns: undefined
      }
      wall_partner_withdraw: {
        Args: { _address: string; _channel: string; _tg: number }
        Returns: string
      }
      wall_publish_user_task: {
        Args: { _payment_id: string; _tg: number; _title: string; _url: string }
        Returns: string
      }
      wall_raid_load: {
        Args: { _tg: number }
        Returns: {
          created_at: string
          keys: number
          shields: number
          spins: number
          spins_at: string
          tg_id: number
        }
        SetofOptions: {
          from: "*"
          to: "wall_raid_state"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      wall_raid_spin: {
        Args: { _revenge?: number; _tg: number }
        Returns: Json
      }
      wall_referral_milestone: { Args: { _tg: number }; Returns: number }
      wall_settle_squad_weeks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      wall_smart_notifications: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      wall_squad_board: { Args: Record<PropertyKey, never>; Returns: Json }
      wall_squad_manage: {
        Args: {
          _action: string
          _emblem?: string
          _name?: string
          _squad?: string
          _tg: number
        }
        Returns: string
      }
      wall_start_task: {
        Args: { _task: string; _tg: number }
        Returns: undefined
      }
      wall_story_answer: {
        Args: { _guess: string; _tg: number }
        Returns: Json
      }
      wall_story_norm: { Args: { _t: string }; Returns: string }
      wall_story_today: { Args: Record<PropertyKey, never>; Returns: number }
      wall_story_use: { Args: { _item: string; _tg: number }; Returns: Json }
      wall_today_gift: { Args: { _amount: number }; Returns: string }
      wall_tournament_prize: { Args: { _rank: number }; Returns: number }
      wall_tournament_suspects: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      wall_upgrade_hero: {
        Args: { _hero: number; _tg: number }
        Returns: number
      }
      wall_upsert_user: {
        Args: {
          _first: string
          _photo: string
          _ref: number
          _tg: number
          _username: string
        }
        Returns: undefined
      }
      zro_invite_reward: {
        Args: { _amount: number; _tg: number }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
