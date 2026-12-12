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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      cart_items: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          product_id: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          product_id: string
          quantity?: number
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          product_id?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "shop_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      category_mappings: {
        Row: {
          canonical: string
          created_at: string
          id: string
          store_id: string
          type: string
          variation: string
        }
        ComputedFields: never
        Insert: {
          canonical: string
          created_at?: string
          id?: string
          store_id: string
          type?: string
          variation: string
        }
        Update: {
          canonical?: string
          created_at?: string
          id?: string
          store_id?: string
          type?: string
          variation?: string
        }
        Relationships: [
          {
            foreignKeyName: "category_mappings_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          created_at: string
          email: string | null
          gender: string | null
          group_invite_sent_at: string | null
          id: string
          location: string | null
          loyalty_points: number
          mobile: string
          name: string | null
          pincode: string | null
          state: string | null
          store_id: string
          total_spent: number
          updated_at: string
          visit_count: number
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          group_invite_sent_at?: string | null
          id?: string
          location?: string | null
          loyalty_points?: number
          mobile: string
          name?: string | null
          pincode?: string | null
          state?: string | null
          store_id: string
          total_spent?: number
          updated_at?: string
          visit_count?: number
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          group_invite_sent_at?: string | null
          id?: string
          location?: string | null
          loyalty_points?: number
          mobile?: string
          name?: string | null
          pincode?: string | null
          state?: string | null
          store_id?: string
          total_spent?: number
          updated_at?: string
          visit_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "customers_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      deleted_invoices_log: {
        Row: {
          customer_id: string | null
          deleted_at: string
          deleted_by: string | null
          delivery_cost: number | null
          discount_amount: number | null
          employee_id: string | null
          id: string
          invoice_created_at: string | null
          invoice_created_by: string | null
          invoice_id: string
          invoice_number: string | null
          items: Json | null
          payment_method: string | null
          pending_amount: number | null
          source: string | null
          status: string | null
          store_id: string
          subtotal: number | null
          tax_amount: number | null
          total_amount: number | null
        }
        ComputedFields: never
        Insert: {
          customer_id?: string | null
          deleted_at?: string
          deleted_by?: string | null
          delivery_cost?: number | null
          discount_amount?: number | null
          employee_id?: string | null
          id?: string
          invoice_created_at?: string | null
          invoice_created_by?: string | null
          invoice_id: string
          invoice_number?: string | null
          items?: Json | null
          payment_method?: string | null
          pending_amount?: number | null
          source?: string | null
          status?: string | null
          store_id: string
          subtotal?: number | null
          tax_amount?: number | null
          total_amount?: number | null
        }
        Update: {
          customer_id?: string | null
          deleted_at?: string
          deleted_by?: string | null
          delivery_cost?: number | null
          discount_amount?: number | null
          employee_id?: string | null
          id?: string
          invoice_created_at?: string | null
          invoice_created_by?: string | null
          invoice_id?: string
          invoice_number?: string | null
          items?: Json | null
          payment_method?: string | null
          pending_amount?: number | null
          source?: string | null
          status?: string | null
          store_id?: string
          subtotal?: number | null
          tax_amount?: number | null
          total_amount?: number | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      employee_auth_passwords: {
        Row: {
          created_at: string
          email: string
          id: string
          password: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          password: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          password?: string
          user_id?: string
        }
        Relationships: []
      }
      employees: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          joining_date: string | null
          name: string
          phone: string | null
          role: string
          salary: number | null
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          joining_date?: string | null
          name: string
          phone?: string | null
          role?: string
          salary?: number | null
          store_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          joining_date?: string | null
          name?: string
          phone?: string | null
          role?: string
          salary?: number | null
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employees_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      held_invoices: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          held_by: string | null
          id: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          held_by?: string | null
          id?: string
          store_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          held_by?: string | null
          id?: string
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "held_invoices_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      home_banners: {
        Row: {
          created_at: string
          headline: string | null
          id: string
          image_url: string
          is_active: boolean
          product_id: string
          sort_order: number
          store_id: string
          subheadline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          headline?: string | null
          id?: string
          image_url: string
          is_active?: boolean
          product_id: string
          sort_order?: number
          store_id: string
          subheadline?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          headline?: string | null
          id?: string
          image_url?: string
          is_active?: boolean
          product_id?: string
          sort_order?: number
          store_id?: string
          subheadline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      instagram_campaign_drafts: {
        Row: {
          email_body: string
          email_subject: string
          instagram_url: string
          sms_body: string
          store_id: string
          template_name: string
          updated_at: string
          whatsapp_body: string
        }
        ComputedFields: never
        Insert: {
          email_body: string
          email_subject: string
          instagram_url: string
          sms_body: string
          store_id: string
          template_name?: string
          updated_at?: string
          whatsapp_body: string
        }
        Update: {
          email_body?: string
          email_subject?: string
          instagram_url?: string
          sms_body?: string
          store_id?: string
          template_name?: string
          updated_at?: string
          whatsapp_body?: string
        }
        Relationships: [
          {
            foreignKeyName: "instagram_campaign_drafts_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: true
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_batches: {
        Row: {
          batch_number: string | null
          buying_price: number
          created_at: string
          id: string
          product_id: string
          quantity: number
          received_at: string
          store_id: string
          supplier: string | null
        }
        ComputedFields: never
        Insert: {
          batch_number?: string | null
          buying_price?: number
          created_at?: string
          id?: string
          product_id: string
          quantity?: number
          received_at?: string
          store_id: string
          supplier?: string | null
        }
        Update: {
          batch_number?: string | null
          buying_price?: number
          created_at?: string
          id?: string
          product_id?: string
          quantity?: number
          received_at?: string
          store_id?: string
          supplier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_batches_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          batch_id: string | null
          discount: number
          id: string
          invoice_id: string
          product_id: string
          quantity: number
          returned_quantity: number
          tax_amount: number
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          discount?: number
          id?: string
          invoice_id: string
          product_id: string
          quantity?: number
          returned_quantity?: number
          tax_amount?: number
          total: number
          unit_price: number
        }
        Update: {
          batch_id?: string | null
          discount?: number
          id?: string
          invoice_id?: string
          product_id?: string
          quantity?: number
          returned_quantity?: number
          tax_amount?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_returns: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          invoice_id: string
          invoice_item_id: string
          product_id: string
          quantity_returned: number
          reason: string | null
          refund_amount: number
          store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id: string
          invoice_item_id: string
          product_id: string
          quantity_returned?: number
          reason?: string | null
          refund_amount?: number
          store_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string
          invoice_item_id?: string
          product_id?: string
          quantity_returned?: number
          reason?: string | null
          refund_amount?: number
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_returns_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_returns_invoice_item_id_fkey"
            columns: ["invoice_item_id"]
            isOneToOne: false
            referencedRelation: "invoice_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_returns_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_returns_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          address_token: string | null
          address_token_expires_at: string | null
          awb_no: string | null
          courier_name: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          delivery_cost: number
          discount_amount: number
          employee_id: string | null
          id: string
          invoice_number: string
          loyalty_points_earned: number
          notes: string | null
          payment_method: string
          pending_amount: number
          shipping_address_line1: string | null
          shipping_address_line2: string | null
          shipping_city: string | null
          shipping_email: string | null
          shipping_name: string | null
          shipping_phone: string | null
          shipping_phone_alt: string | null
          shipping_pincode: string | null
          shipping_state: string | null
          source: string
          status: string
          store_id: string
          subtotal: number
          tax_amount: number
          total_amount: number
        }
        ComputedFields: never
        Insert: {
          address_token?: string | null
          address_token_expires_at?: string | null
          awb_no?: string | null
          courier_name?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          delivery_cost?: number
          discount_amount?: number
          employee_id?: string | null
          id?: string
          invoice_number: string
          loyalty_points_earned?: number
          notes?: string | null
          payment_method?: string
          pending_amount?: number
          shipping_address_line1?: string | null
          shipping_address_line2?: string | null
          shipping_city?: string | null
          shipping_email?: string | null
          shipping_name?: string | null
          shipping_phone?: string | null
          shipping_phone_alt?: string | null
          shipping_pincode?: string | null
          shipping_state?: string | null
          source?: string
          status?: string
          store_id: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
        }
        Update: {
          address_token?: string | null
          address_token_expires_at?: string | null
          awb_no?: string | null
          courier_name?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          delivery_cost?: number
          discount_amount?: number
          employee_id?: string | null
          id?: string
          invoice_number?: string
          loyalty_points_earned?: number
          notes?: string | null
          payment_method?: string
          pending_amount?: number
          shipping_address_line1?: string | null
          shipping_address_line2?: string | null
          shipping_city?: string | null
          shipping_email?: string | null
          shipping_name?: string | null
          shipping_phone?: string | null
          shipping_phone_alt?: string | null
          shipping_pincode?: string | null
          shipping_state?: string | null
          source?: string
          status?: string
          store_id?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      loyalty_transactions: {
        Row: {
          created_at: string
          customer_id: string
          description: string | null
          id: string
          invoice_id: string | null
          points: number
          store_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          description?: string | null
          id?: string
          invoice_id?: string | null
          points: number
          store_id: string
          type?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          description?: string | null
          id?: string
          invoice_id?: string | null
          points?: number
          store_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "loyalty_transactions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_transactions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_transactions_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_messages: {
        Row: {
          campaign: string
          created_at: string
          created_by: string | null
          customer_id: string | null
          error: string | null
          id: string
          phone: string
          status: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          campaign?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          error?: string | null
          id?: string
          phone: string
          status?: string
          store_id: string
        }
        Update: {
          campaign?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          error?: string | null
          id?: string
          phone?: string
          status?: string
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_messages_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_messages_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      operating_costs: {
        Row: {
          amount: number
          cost_type: string
          created_at: string
          created_by: string | null
          frequency: string
          id: string
          notes: string | null
          period_end: string
          period_start: string
          receipt_url: string | null
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cost_type: string
          created_at?: string
          created_by?: string | null
          frequency: string
          id?: string
          notes?: string | null
          period_end: string
          period_start: string
          receipt_url?: string | null
          store_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          cost_type?: string
          created_at?: string
          created_by?: string | null
          frequency?: string
          id?: string
          notes?: string | null
          period_end?: string
          period_start?: string
          receipt_url?: string | null
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "operating_costs_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          quantity: number
          tax_amount: number
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          order_id: string
          product_id: string
          quantity?: number
          tax_amount?: number
          total: number
          unit_price: number
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          quantity?: number
          tax_amount?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          courier_name: string | null
          created_at: string
          customer_id: string
          discount_amount: number
          dtdc_service_type: string | null
          id: string
          notes: string | null
          order_number: string
          payment_id: string | null
          payment_method: string | null
          payment_status: string
          shipping_address_id: string | null
          shipping_amount: number
          shiprocket_order_id: string | null
          shiprocket_shipment_id: string | null
          status: string
          store_id: string
          subtotal: number
          tax_amount: number
          total_amount: number
          tracking_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          courier_name?: string | null
          created_at?: string
          customer_id: string
          discount_amount?: number
          dtdc_service_type?: string | null
          id?: string
          notes?: string | null
          order_number: string
          payment_id?: string | null
          payment_method?: string | null
          payment_status?: string
          shipping_address_id?: string | null
          shipping_amount?: number
          shiprocket_order_id?: string | null
          shiprocket_shipment_id?: string | null
          status?: string
          store_id: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          tracking_number?: string | null
          updated_at?: string
        }
        Update: {
          courier_name?: string | null
          created_at?: string
          customer_id?: string
          discount_amount?: number
          dtdc_service_type?: string | null
          id?: string
          notes?: string | null
          order_number?: string
          payment_id?: string | null
          payment_method?: string | null
          payment_status?: string
          shipping_address_id?: string | null
          shipping_amount?: number
          shiprocket_order_id?: string | null
          shiprocket_shipment_id?: string | null
          status?: string
          store_id?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          tracking_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "shop_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shipping_address_id_fkey"
            columns: ["shipping_address_id"]
            isOneToOne: false
            referencedRelation: "shipping_addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      otp_codes: {
        Row: {
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
          used?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          used?: boolean
        }
        Relationships: []
      }
      products: {
        Row: {
          brand: string | null
          buying_price: number | null
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          hsn_code: string | null
          id: string
          is_active: boolean
          material: string | null
          mrp: number | null
          name: string
          photo_url: string | null
          selling_price: number
          size: string | null
          sku: string
          store_id: string
          subcategory: string | null
          tax_rate: number
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          buying_price?: number | null
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          hsn_code?: string | null
          id?: string
          is_active?: boolean
          material?: string | null
          mrp?: number | null
          name: string
          photo_url?: string | null
          selling_price?: number
          size?: string | null
          sku: string
          store_id: string
          subcategory?: string | null
          tax_rate?: number
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          brand?: string | null
          buying_price?: number | null
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          hsn_code?: string | null
          id?: string
          is_active?: boolean
          material?: string | null
          mrp?: number | null
          name?: string
          photo_url?: string | null
          selling_price?: number
          size?: string | null
          sku?: string
          store_id?: string
          subcategory?: string | null
          tax_rate?: number
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          role: string
          store_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          role?: string
          store_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          role?: string
          store_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      purchases: {
        Row: {
          amount: number
          bill_url: string | null
          created_at: string
          created_by: string | null
          details: string | null
          gst_applicable: boolean
          id: string
          purchase_date: string
          quantity: number
          store_id: string
          total_cost: number
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bill_url?: string | null
          created_at?: string
          created_by?: string | null
          details?: string | null
          gst_applicable?: boolean
          id?: string
          purchase_date?: string
          quantity?: number
          store_id: string
          total_cost: number
          vendor_name: string
        }
        Update: {
          amount?: number
          bill_url?: string | null
          created_at?: string
          created_by?: string | null
          details?: string | null
          gst_applicable?: boolean
          id?: string
          purchase_date?: string
          quantity?: number
          store_id?: string
          total_cost?: number
          vendor_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchases_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_addresses: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string
          created_at: string
          customer_id: string
          id: string
          is_default: boolean
          name: string
          phone: string
          pincode: string
          state: string
        }
        ComputedFields: never
        Insert: {
          address_line1: string
          address_line2?: string | null
          city: string
          created_at?: string
          customer_id: string
          id?: string
          is_default?: boolean
          name: string
          phone: string
          pincode: string
          state: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string
          created_at?: string
          customer_id?: string
          id?: string
          is_default?: boolean
          name?: string
          phone?: string
          pincode?: string
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipping_addresses_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "shop_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_customers: {
        Row: {
          created_at: string
          email: string | null
          id: string
          name: string | null
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      shop_email_otps: {
        Row: {
          attempts: number
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
          used?: boolean
        }
        Update: {
          attempts?: number
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          used?: boolean
        }
        Relationships: []
      }
      shop_mobile_otps: {
        Row: {
          attempts: number
          code: string
          created_at: string
          expires_at: string
          id: string
          phone: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code: string
          created_at?: string
          expires_at: string
          id?: string
          phone: string
          used?: boolean
        }
        Update: {
          attempts?: number
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          phone?: string
          used?: boolean
        }
        Relationships: []
      }
      shop_visitors: {
        Row: {
          created_at: string
          email: string | null
          id: string
          last_seen_at: string
          marketing_consent: Json | null
          name: string
          phone: string | null
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          last_seen_at?: string
          marketing_consent?: Json | null
          name: string
          phone?: string | null
          verified_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          last_seen_at?: string
          marketing_consent?: Json | null
          name?: string
          phone?: string | null
          verified_at?: string
        }
        Relationships: []
      }
      store_settings: {
        Row: {
          created_at: string
          default_discount_percent: number
          id: string
          invoice_prefix: string
          loyalty_amount_unit: number
          loyalty_points_per_amount: number
          sms_enabled: boolean
          store_id: string
          updated_at: string
          whatsapp_enabled: boolean
          whatsapp_group_template: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_discount_percent?: number
          id?: string
          invoice_prefix?: string
          loyalty_amount_unit?: number
          loyalty_points_per_amount?: number
          sms_enabled?: boolean
          store_id: string
          updated_at?: string
          whatsapp_enabled?: boolean
          whatsapp_group_template?: string | null
        }
        Update: {
          created_at?: string
          default_discount_percent?: number
          id?: string
          invoice_prefix?: string
          loyalty_amount_unit?: number
          loyalty_points_per_amount?: number
          sms_enabled?: boolean
          store_id?: string
          updated_at?: string
          whatsapp_enabled?: boolean
          whatsapp_group_template?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_settings_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: true
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      stores: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          gst_number: string | null
          gst_state_code: string | null
          id: string
          location: string | null
          logo_url: string | null
          name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          gst_number?: string | null
          gst_state_code?: string | null
          id?: string
          location?: string | null
          logo_url?: string | null
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          gst_number?: string | null
          gst_state_code?: string | null
          id?: string
          location?: string | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_permissions: {
        Row: {
          can_ai_upload: boolean
          can_customers: boolean
          can_dashboard: boolean
          can_edit_invoices: boolean
          can_employees: boolean
          can_inventory: boolean
          can_invoicing: boolean
          can_loyalty: boolean
          can_photos: boolean
          can_print_stickers: boolean
          can_purchases: boolean
          can_reports: boolean
          can_settings: boolean
          can_shipping_calculator: boolean
          can_stock_summary: boolean
          can_upload_inventory: boolean
          can_view_buying_price: boolean
          created_at: string
          id: string
          store_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_ai_upload?: boolean
          can_customers?: boolean
          can_dashboard?: boolean
          can_edit_invoices?: boolean
          can_employees?: boolean
          can_inventory?: boolean
          can_invoicing?: boolean
          can_loyalty?: boolean
          can_photos?: boolean
          can_print_stickers?: boolean
          can_purchases?: boolean
          can_reports?: boolean
          can_settings?: boolean
          can_shipping_calculator?: boolean
          can_stock_summary?: boolean
          can_upload_inventory?: boolean
          can_view_buying_price?: boolean
          created_at?: string
          id?: string
          store_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_ai_upload?: boolean
          can_customers?: boolean
          can_dashboard?: boolean
          can_edit_invoices?: boolean
          can_employees?: boolean
          can_inventory?: boolean
          can_invoicing?: boolean
          can_loyalty?: boolean
          can_photos?: boolean
          can_print_stickers?: boolean
          can_purchases?: boolean
          can_reports?: boolean
          can_settings?: boolean
          can_shipping_calculator?: boolean
          can_stock_summary?: boolean
          can_upload_inventory?: boolean
          can_view_buying_price?: boolean
          created_at?: string
          id?: string
          store_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_permissions_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_assignments: {
        Row: {
          assigned_at: string
          customer_phone: string
          id: string
          last_message_at: string
          number_id: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          customer_phone: string
          id?: string
          last_message_at?: string
          number_id: string
          store_id: string
        }
        Update: {
          assigned_at?: string
          customer_phone?: string
          id?: string
          last_message_at?: string
          number_id?: string
          store_id?: string
        }
        Relationships: []
      }
      whatsapp_inbound_log: {
        Row: {
          assigned_number_id: string | null
          created_at: string
          error: string | null
          forwarded_ok: boolean
          from_phone: string | null
          id: string
          message_text: string | null
          raw_payload: Json | null
          store_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_number_id?: string | null
          created_at?: string
          error?: string | null
          forwarded_ok?: boolean
          from_phone?: string | null
          id?: string
          message_text?: string | null
          raw_payload?: Json | null
          store_id: string
        }
        Update: {
          assigned_number_id?: string | null
          created_at?: string
          error?: string | null
          forwarded_ok?: boolean
          from_phone?: string | null
          id?: string
          message_text?: string | null
          raw_payload?: Json | null
          store_id?: string
        }
        Relationships: []
      }
      whatsapp_numbers: {
        Row: {
          api_key: string | null
          api_url: string | null
          created_at: string
          id: string
          is_active: boolean
          label: string
          last_used_at: string | null
          message_count: number
          phone: string
          provider: string
          sort_order: number
          store_id: string
          template_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          api_url?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          last_used_at?: string | null
          message_count?: number
          phone: string
          provider?: string
          sort_order?: number
          store_id: string
          template_name?: string | null
          updated_at?: string
        }
        Update: {
          api_key?: string | null
          api_url?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          last_used_at?: string | null
          message_count?: number
          phone?: string
          provider?: string
          sort_order?: number
          store_id?: string
          template_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_manage_purchases: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      cancel_online_order: { Args: { p_order_id: string }; Returns: Json }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_current_user_store_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_in_stock_product_ids: {
        Args: { p_store_id: string }
        Returns: string[]
      }
      get_in_stock_shop_products: {
        Args: { p_category?: string; p_limit?: number; p_store_id: string }
        Returns: {
          brand: string | null
          buying_price: number | null
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          hsn_code: string | null
          id: string
          is_active: boolean
          material: string | null
          mrp: number | null
          name: string
          photo_url: string | null
          selling_price: number
          size: string | null
          sku: string
          store_id: string
          subcategory: string | null
          tax_rate: number
          updated_at: string
          video_url: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "products"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_in_stock_shop_products_page: {
        Args: {
          p_category?: string
          p_limit?: number
          p_offset?: number
          p_store_id: string
        }
        Returns: {
          brand: string | null
          buying_price: number | null
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          hsn_code: string | null
          id: string
          is_active: boolean
          material: string | null
          mrp: number | null
          name: string
          photo_url: string | null
          selling_price: number
          size: string | null
          sku: string
          store_id: string
          subcategory: string | null
          tax_rate: number
          updated_at: string
          video_url: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "products"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_inventory_overview: {
        Args: { p_store_id: string }
        Returns: {
          avg_buying_price: number
          last_stock_added_at: string
          product: Json
          sold_quantity: number
          total_stock: number
        }[]
      }
      get_inventory_overview_paged: {
        Args: { p_limit: number; p_offset: number; p_store_id: string }
        Returns: {
          avg_buying_price: number
          last_stock_added_at: string
          product: Json
          sold_quantity: number
          total_stock: number
        }[]
      }
      get_invoice_by_address_token: { Args: { p_token: string }; Returns: Json }
      get_invoicing_products: {
        Args: { p_store_id: string }
        Returns: {
          brand: string
          category: string
          color: string
          id: string
          name: string
          selling_price: number
          size: string
          sku: string
          stock: number
          subcategory: string
          tax_rate: number
        }[]
      }
      get_online_orders_for_products: {
        Args: { p_product_ids: string[]; p_store_id: string }
        Returns: {
          created_at: string
          customer_id: string
          customer_mobile: string
          customer_name: string
          order_id: string
          order_number: string
          sold_qty: number
          sold_value: number
          total_amount: number
        }[]
      }
      get_product_stock: { Args: { p_product_id: string }; Returns: number }
      get_public_invoice: { Args: { p_invoice_id: string }; Returns: Json }
      get_sold_invoices_for_products: {
        Args: { p_product_ids: string[]; p_store_id: string }
        Returns: {
          created_at: string
          customer_id: string
          customer_mobile: string
          customer_name: string
          invoice_id: string
          invoice_number: string
          sold_qty: number
          sold_value: number
          source: string
          total_amount: number
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recalc_invoice_totals: {
        Args: { p_invoice_id: string }
        Returns: undefined
      }
      search_invoicing_products: {
        Args: { p_limit?: number; p_query: string; p_store_id: string }
        Returns: {
          brand: string
          category: string
          color: string
          id: string
          name: string
          selling_price: number
          size: string
          sku: string
          stock: number
          subcategory: string
          tax_rate: number
        }[]
      }
      shop_customer_in_user_store: {
        Args: { _customer_id: string }
        Returns: boolean
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      submit_invoice_address: {
        Args: {
          p_city: string
          p_email: string
          p_line1: string
          p_line2: string
          p_name: string
          p_phone: string
          p_pincode: string
          p_state: string
          p_token: string
        }
        Returns: Json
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
