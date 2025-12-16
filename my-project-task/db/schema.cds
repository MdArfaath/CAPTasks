namespace com.demo.po;

using { cuid, managed } from '@sap/cds/common';

/*------------------------------------------------------------------
  BUSINESS ENTITIES
------------------------------------------------------------------*/

entity PoHeader : managed {
  key ID        : Integer;
      poNumber  : String(30);
      vendor    : String(50);
      status    : String(20);
      totalAmt  : Decimal(15,2);

  Items : Composition of many PoItem
    on Items.poHeader = $self;
}

entity PoItem : managed {
  key ID        : Integer;
      poHeader  : Association to PoHeader;
      material  : String(40);
      quantity  : Integer;
      price     : Decimal(13,2);
}

/*------------------------------------------------------------------
  ERROR & AUDIT ENTITIES
------------------------------------------------------------------*/

entity AppErrorLog {
  key ID        : UUID;
      source    : String(50);
      message   : String(255);
      createdAt : Timestamp;
}

entity AppAuditLog {
  key ID        : UUID;
      entity    : String(50);
      action    : String(20);
      recordId  : String(50);
      userId    : String(50);
      createdAt : Timestamp;
}
