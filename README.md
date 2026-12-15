# n8n-nodes-conexio

This is an n8n community node for [Conexio](https://conexio.dev/?utm_source=n8n&utm_medium=connector&mtm_group=automates&mtm_placement=n8n-readme), made by Solution Infomedia, the company behind Conexio.

It lets your workflows read and write customers, suppliers, products, invoices, orders, payments and more in **Acomba
accounting software**, and in the other accounting and ERP systems connected to Conexio.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Trigger](#trigger) ·
[Examples](#examples) · [Good to know](#good-to-know) · [Support](#support)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community
nodes documentation, with the package name `n8n-nodes-conexio`.

## Credentials

You need a Conexio licence, with your accounting software connected to it. In the
[Conexio portal](https://app.conexio.dev/?utm_source=n8n&utm_medium=connector&mtm_group=automates&mtm_placement=n8n-readme):

1. Note your **licence code**.
2. Create an **API key**, with the `entity:read` scope, and `entity:write` to create or update records.
3. Note the **company code** of your connection, on the Connections page.

Enter the three values in a new “Conexio API” credential. n8n tests it by reading one customer.

## Operations

The **Conexio** node has 41 resources, such as Customer, Supplier, Product, Customer Invoice, Customer Order,
Supplier Invoice and GL Account.

| Operation | What it does |
| --- | --- |
| Create | Creates a record. In Acomba, creating a product that already exists updates it |
| Get | Retrieves a record by its number, such as the customer number |
| Get Many | Retrieves a list of records, with conditions, sorting and a limit |
| Update | Changes only the fields you fill in; never creates a record in Acomba |

The operations, fields and conditions you can use depend on the accounting software connected to Conexio. When your
system does not offer one, the node shows the message Conexio returned.

## Trigger

The **Conexio Trigger** node checks at the interval you choose:

- **New Document**: a new dated document, such as a customer invoice;
- **New or Updated Record**: a record was created or changed.

The first check only remembers what already exists. *Days to Look Back* sets how far back each check looks, so a
document dated before that window is not seen.

## Examples

**Tell the team about each new invoice**

1. Conexio Trigger: event *New Document*, resource *Customer Invoice*.
2. Slack or email node: use the fields of the invoice in the message.

**Find a customer by its number**

1. Conexio: resource *Customer*, operation *Get Many*.
2. Add a condition: *Customer Number*, *Equals*, `C1001`.

**Add a customer from a form**

1. n8n Form Trigger.
2. Conexio: resource *Customer*, operation *Create*. Under *Additional Fields*, fill in *Customer Number* and
   *Customer Name*. With Acomba, a customer number that already exists is refused: the existing customer is not changed.

## Good to know

- Output fields keep their Conexio names, which are in French (for example `NomClient`). The same names are used in
  *Options > Filter*, *Fields* and *Order By*.
- Dates have no time zone.
- *Other Fields (JSON)* accepts any field that is not in the list.
- See the [Conexio documentation](https://docs.conexio.dev/?utm_source=n8n&utm_medium=connector&mtm_group=automates&mtm_placement=n8n-readme).

## Support

supportprogweb@solutioninfomedia.com

## License

[MIT](LICENSE.md)
