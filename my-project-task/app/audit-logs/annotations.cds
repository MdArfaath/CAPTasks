using POService as service from '../../srv/service';
annotate service.AuditLogs with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'entity',
                Value : entity,
            },
            {
                $Type : 'UI.DataField',
                Label : 'action',
                Value : action,
            },
            {
                $Type : 'UI.DataField',
                Label : 'recordId',
                Value : recordId,
            },
            {
                $Type : 'UI.DataField',
                Label : 'userId',
                Value : userId,
            },
            {
                $Type : 'UI.DataField',
                Label : 'createdAt',
                Value : createdAt,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'entity',
            Value : entity,
        },
        {
            $Type : 'UI.DataField',
            Label : 'action',
            Value : action,
        },
        {
            $Type : 'UI.DataField',
            Label : 'recordId',
            Value : recordId,
        },
        {
            $Type : 'UI.DataField',
            Label : 'userId',
            Value : userId,
        },
        {
            $Type : 'UI.DataField',
            Label : 'createdAt',
            Value : createdAt,
        },
    ],
);

