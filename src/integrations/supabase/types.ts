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
      game_sessions: {
        Row: {
          finished: boolean
          game: string
          id: string
          reward: number
          started_at: string
          user_id: number
        }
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
      gifts: {
        Row: {
          amount: number
          claimed: boolean
          claimed_at: string | null
          created_at: string
          id: string
          user_id: number
        }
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
      job_runs: {
        Row: {
          created_at: string
          cursor_id: number
          done: boolean
          key: string
          sent: number
        }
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
      news_posts: {
        Row: {
          body: string
          created_at: string
          id: number
        }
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
          name: string
          price_ton: number
          rate_per_hour: number
          sort: number
          tier: number
        }
        Insert: {
          active?: boolean
          duration_days?: number
          id?: string
          image?: string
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
          name?: string
          price_ton?: number
          rate_per_hour?: number
          sort?: number
          tier?: number
        }
        Relationships: []
      }
      task_completions: {
        Row: {
          created_at: string
          task_id: string
          user_id: number
        }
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
      user_servers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          rate_per_hour: number
          server_id: string
          user_id: number
        }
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_balance: { Args: { _amount: number; _uid: number }; Returns: number }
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
